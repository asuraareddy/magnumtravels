import fs from "fs/promises";
import path from "path";

const dbPath = path.join(process.cwd(), "data", "db.json");

// Types definition
export interface Banner {
  id: string;
  imageUrl: string;
  title: string;
  subtitle: string;
  active: boolean;
}

export interface Destination {
  id: string;
  name: string;
  price: string;
  imageUrl: string;
  shortDescription: string;
  details: string;
}

export interface Service {
  id: string;
  iconName: string;
  imageUrl: string;
  title: string;
  description: string;
  details: string;
}

export interface Offer {
  id: string;
  imageUrl: string;
  title: string;
  description: string;
  expiryDate: string;
  buttonText: string;
}

export interface FAQ {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface Testimonial {
  id: string;
  name: string;
  photoUrl: string;
  rating: number;
  review: string;
  source: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  type: "image" | "video";
  title: string;
}

export interface Blog {
  id: string;
  title: string;
  slug: string;
  imageUrl: string;
  content: string;
  author: string;
  createdAt: string;
}

export interface Lead {
  id: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  whatsApp: boolean;
  email: string;
  destination: string;
  travelDate: string;
  service: string;
  message: string;
  status: "New" | "Contacted" | "Completed" | "Cancelled";
  adults?: number;
  children?: number;
}

export interface User {
  id: string;
  username: string;
  passwordHash: string;
  role: "Admin" | "Editor";
}

export interface DBStructure {
  banners: Banner[];
  destinations: Destination[];
  services: Service[];
  offers: Offer[];
  faqs: FAQ[];
  testimonials: Testimonial[];
  gallery: GalleryItem[];
  blogs: Blog[];
  leads: Lead[];
  users: User[];
}

// Low-level read/write
async function readDB(): Promise<DBStructure> {
  try {
    const raw = await fs.readFile(dbPath, "utf-8");
    return JSON.parse(raw);
  } catch (error) {
    console.error("Error reading database file, using fallback template", error);
    return {
      banners: [],
      destinations: [],
      services: [],
      offers: [],
      faqs: [],
      testimonials: [],
      gallery: [],
      blogs: [],
      leads: [],
      users: [],
    };
  }
}

async function writeDB(data: DBStructure): Promise<void> {
  const dir = path.dirname(dbPath);
  try {
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(dbPath, JSON.stringify(data, null, 2), "utf-8");
  } catch (error) {
    console.error("Error writing to database file", error);
    throw new Error("Database write error");
  }
}

// High-level CRUD operations
export async function getResourceList<K extends keyof DBStructure>(
  resource: K
): Promise<DBStructure[K]> {
  const db = await readDB();
  return db[resource];
}

export async function getResourceItem<K extends keyof DBStructure>(
  resource: K,
  id: string
): Promise<DBStructure[K][number] | null> {
  const list = await getResourceList(resource);
  return (list as any[]).find((item) => item.id === id) || null;
}

export async function createResourceItem<K extends keyof DBStructure>(
  resource: K,
  itemData: Omit<DBStructure[K][number], "id" | "createdAt"> & { id?: string; createdAt?: string }
): Promise<DBStructure[K][number]> {
  const db = await readDB();
  const newItem = {
    ...itemData,
    id: itemData.id || `${resource.slice(0, -1)}-${Date.now()}`,
  };

  if (resource === "blogs" && !newItem.createdAt) {
    (newItem as any).createdAt = new Date().toISOString();
  }

  (db[resource] as any[]).push(newItem);
  await writeDB(db);
  return newItem as DBStructure[K][number];
}

export async function updateResourceItem<K extends keyof DBStructure>(
  resource: K,
  id: string,
  updatedData: Partial<DBStructure[K][number]>
): Promise<DBStructure[K][number] | null> {
  const db = await readDB();
  const list = db[resource] as any[];
  const idx = list.findIndex((item) => item.id === id);
  if (idx === -1) return null;

  list[idx] = { ...list[idx], ...updatedData };
  await writeDB(db);
  return list[idx];
}

export async function deleteResourceItem<K extends keyof DBStructure>(
  resource: K,
  id: string
): Promise<boolean> {
  const db = await readDB();
  const list = db[resource] as any[];
  const initialLength = list.length;
  db[resource] = list.filter((item) => item.id !== id) as any;
  if (db[resource].length === initialLength) return false;

  await writeDB(db);
  return true;
}
