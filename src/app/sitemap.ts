import { MetadataRoute } from "next";
import { getResourceList } from "@/lib/db-adapter";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://magnumtourism.com";

  // Define core static routes
  const staticPages = [
    "",
    "/services",
    "/destinations",
    "/offers",
    "/blog",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  try {
    // Generate dynamic routes for services
    const services = await getResourceList("services");
    const servicePages = services.map((srv) => ({
      url: `${baseUrl}/services/${srv.id}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));

    // Generate dynamic routes for destinations
    const destinations = await getResourceList("destinations");
    const destinationPages = destinations.map((dest) => ({
      url: `${baseUrl}/destinations/${dest.id}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));

    // Generate dynamic routes for blogs
    const blogs = await getResourceList("blogs");
    const blogPages = blogs.map((blog) => ({
      url: `${baseUrl}/blog/${blog.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.5,
    }));

    return [...staticPages, ...servicePages, ...destinationPages, ...blogPages];
  } catch (error) {
    console.error("Sitemap generation error, returning static routes fallback:", error);
    return staticPages;
  }
}
export const revalidate = 86400; // Cache sitemap for 24h
