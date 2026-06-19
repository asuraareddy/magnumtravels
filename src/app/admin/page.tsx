"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Users,
  Image as ImageIcon,
  Tag,
  MapPin,
  ClipboardList,
  FileText,
  HelpCircle,
  LogOut,
  Download,
  Plus,
  Trash2,
  Edit2,
  Upload,
  Search,
  CheckCircle,
  Calendar,
} from "lucide-react";
import { Lead, Banner, Offer, Destination, Service, Blog, FAQ, GalleryItem } from "@/lib/db-adapter";

type Tab = "leads" | "banners" | "offers" | "destinations" | "services" | "blogs" | "faqs";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<Tab>("leads");
  const [currentUser, setCurrentUser] = useState<{ username: string; role: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // Data states
  const [leads, setLeads] = useState<Lead[]>([]);
  const [banners, setBanners] = useState<Banner[]>([]);
  const [offers, setOffers] = useState<Offer[]>([]);
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [faqs, setFaqs] = useState<FAQ[]>([]);

  // Search & Filters
  const [leadSearch, setLeadSearch] = useState("");
  const [leadStatusFilter, setLeadStatusFilter] = useState("All");

  // Form Editor Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"add" | "edit">("add");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(false);

  // Form Fields holding values
  const [formFields, setFormFields] = useState<any>({});

  useEffect(() => {
    // Authenticate dashboard access
    fetch("/api/auth/me")
      .then((res) => {
        if (!res.ok) throw new Error("Unauthorized");
        return res.json();
      })
      .then((data) => {
        setCurrentUser(data.user);
        setLoading(false);
        // Load initial tab data
        loadTabData("leads");
      })
      .catch(() => {
        router.push("/admin/login");
      });
  }, [router]);

  const loadTabData = async (tab: Tab) => {
    try {
      const endpoint = tab === "leads" ? "/api/admin/leads" : `/api/admin/${tab}`;
      const res = await fetch(endpoint);
      if (res.ok) {
        const data = await res.json();
        if (tab === "leads") setLeads(data);
        else if (tab === "banners") setBanners(data);
        else if (tab === "offers") setOffers(data);
        else if (tab === "destinations") setDestinations(data);
        else if (tab === "services") setServices(data);
        else if (tab === "blogs") setBlogs(data);
        else if (tab === "faqs") setFaqs(data);
      }
    } catch (err) {
      console.error(`Failed to load data for tab ${tab}:`, err);
    }
  };

  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab);
    loadTabData(tab);
  };

  const handleLogout = async () => {
    const res = await fetch("/api/auth/me?logout=true");
    if (res.ok) {
      router.push("/admin/login");
      router.refresh();
    }
  };

  // Lead Status Change Trigger
  const handleLeadStatusChange = async (leadId: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/admin/leads/${leadId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setLeads((prev) =>
          prev.map((l) => (l.id === leadId ? { ...l, status: newStatus as any } : l))
        );
      }
    } catch (err) {
      console.error("Status update error:", err);
    }
  };

  const handleLeadDelete = async (leadId: string) => {
    if (!confirm("Are you sure you want to delete this lead?")) return;
    try {
      const res = await fetch(`/api/admin/leads/${leadId}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setLeads((prev) => prev.filter((l) => l.id !== leadId));
      }
    } catch (err) {
      console.error("Lead delete error:", err);
    }
  };

  // CSV Export Utility
  const handleExportCSV = () => {
    const headers = [
      "Date",
      "Time",
      "Name",
      "Phone",
      "WhatsApp",
      "Email",
      "Destination",
      "Travel Date",
      "Service",
      "Message",
      "Adults",
      "Children",
      "Status",
    ];

    const rows = leads.map((l) => [
      l.date,
      l.time,
      `"${l.name.replace(/"/g, '""')}"`,
      l.phone,
      l.whatsApp ? "Yes" : "No",
      l.email,
      `"${(l.destination || "").replace(/"/g, '""')}"`,
      l.travelDate,
      `"${l.service.replace(/"/g, '""')}"`,
      `"${(l.message || "").replace(/"/g, '""')}"`,
      l.adults || "",
      l.children || "",
      l.status,
    ]);

    const csvString = [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
    const blob = new Blob([csvString], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `Magnum_Leads_${new Date().toISOString().split("T")[0]}.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Image Upload handler
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);
    setUploadProgress(true);

    try {
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (res.ok && data.url) {
        setFormFields((prev: any) => ({ ...prev, imageUrl: data.url }));
      } else {
        alert(data.error || "Upload failed");
      }
    } catch (err) {
      console.error(err);
      alert("Error uploading image");
    } finally {
      setUploadProgress(false);
    }
  };

  // Delete Resource item (general)
  const handleDeleteResource = async (id: string) => {
    if (!confirm("Are you sure you want to delete this item?")) return;
    try {
      const res = await fetch(`/api/admin/${activeTab}/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        loadTabData(activeTab);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Open Form editor Modal
  const openEditorModal = (type: "add" | "edit", item?: any) => {
    setModalType(type);
    setIsModalOpen(true);
    if (type === "edit" && item) {
      setEditingId(item.id);
      setFormFields({ ...item });
    } else {
      setEditingId(null);
      // Pre-set empty structures depending on resource
      if (activeTab === "banners") setFormFields({ title: "", subtitle: "", imageUrl: "", active: true });
      else if (activeTab === "offers") setFormFields({ title: "", description: "", imageUrl: "", expiryDate: "", buttonText: "Inquire Now" });
      else if (activeTab === "destinations") setFormFields({ name: "", price: "", imageUrl: "", shortDescription: "", details: "" });
      else if (activeTab === "services") setFormFields({ title: "", description: "", imageUrl: "", iconName: "Compass", details: "" });
      else if (activeTab === "blogs") setFormFields({ title: "", slug: "", imageUrl: "", content: "", author: "Magnum Editor" });
      else if (activeTab === "faqs") setFormFields({ category: "Visa", question: "", answer: "" });
    }
  };

  // Save/Submit Form handler
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = modalType === "add" ? "POST" : "PUT";
    const endpoint = modalType === "add" ? `/api/admin/${activeTab}` : `/api/admin/${activeTab}/${editingId}`;

    try {
      // Automatic slug generator for blogs
      if (activeTab === "blogs" && formFields.title) {
        formFields.slug = formFields.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)+/g, "");
      }

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formFields),
      });

      if (res.ok) {
        setIsModalOpen(false);
        loadTabData(activeTab);
      } else {
        const errData = await res.json();
        alert(errData.error || "Failed to save item.");
      }
    } catch (err) {
      console.error(err);
      alert("Internal save error");
    }
  };

  // Filtered Leads
  const filteredLeads = leads.filter((l) => {
    const matchesSearch =
      l.name.toLowerCase().includes(leadSearch.toLowerCase()) ||
      l.phone.includes(leadSearch) ||
      (l.email && l.email.toLowerCase().includes(leadSearch.toLowerCase())) ||
      l.service.toLowerCase().includes(leadSearch.toLowerCase());

    const matchesStatus = leadStatusFilter === "All" || l.status === leadStatusFilter;

    return matchesSearch && matchesStatus;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-[#0B0F19] flex items-center justify-center text-gray-700 dark:text-gray-350">
        <div className="flex flex-col items-center space-y-4">
          <div className="h-10 w-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          <span className="text-xs font-semibold uppercase tracking-wider">Verifying Session...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0B0F19] pt-20 pb-10 flex">
      {/* Side bar */}
      <aside className="w-64 bg-card border-r border-border-color hidden md:flex flex-col justify-between p-6">
        <div className="space-y-8">
          <div>
            <span className="font-extrabold text-xl text-primary dark:text-white block">MAGNUM</span>
            <span className="text-[10px] font-bold text-accent tracking-widest block uppercase">Control Panel</span>
          </div>

          <nav className="flex flex-col space-y-1">
            {[
              { id: "leads", label: "Leads", icon: Users },
              { id: "banners", label: "Hero Banners", icon: ImageIcon },
              { id: "offers", label: "Promo Offers", icon: Tag },
              { id: "destinations", label: "Destinations", icon: MapPin },
              { id: "services", label: "Services", icon: ClipboardList },
              { id: "blogs", label: "Blogs & Tips", icon: FileText },
              { id: "faqs", label: "FAQs", icon: HelpCircle },
            ].map((t) => {
              const NavIcon = t.icon;
              return (
                <button
                  key={t.id}
                  onClick={() => handleTabChange(t.id as Tab)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 text-xs font-bold rounded-lg cursor-pointer transition-colors ${
                    activeTab === t.id
                      ? "bg-primary text-white"
                      : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                  }`}
                >
                  <NavIcon size={16} />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-4">
          <div className="border-t border-border-color pt-4 flex flex-col">
            <span className="text-xs font-bold text-gray-800 dark:text-white">{currentUser?.username}</span>
            <span className="text-[10px] text-gray-400">{currentUser?.role}</span>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center space-x-2 bg-red-600 hover:bg-red-750 text-white text-xs font-bold py-2.5 rounded-lg transition-colors cursor-pointer"
          >
            <LogOut size={14} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Panel Content */}
      <main className="flex-1 px-4 sm:px-8 max-w-7xl mx-auto overflow-x-hidden">
        <div className="flex flex-col space-y-6">
          
          {/* Header Mobile toggle details */}
          <div className="flex items-center justify-between border-b border-border-color pb-4 md:border-none md:pb-0">
            <div>
              <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white capitalize">
                Manage {activeTab}
              </h1>
              <p className="text-xs text-gray-500">
                Logged in as {currentUser?.username} ({currentUser?.role})
              </p>
            </div>
            {/* Mobile Sign out */}
            <button
              onClick={handleLogout}
              className="md:hidden bg-red-600 text-white p-2 rounded-full"
              title="Sign Out"
            >
              <LogOut size={16} />
            </button>
          </div>

          {/* TAB 1: CUSTOMER LEADS LIST */}
          {activeTab === "leads" && (
            <div className="space-y-4">
              {/* Toolbar */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center space-x-3 w-full sm:max-w-md">
                  <div className="relative w-full">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                      <Search size={14} />
                    </span>
                    <input
                      type="text"
                      placeholder="Search leads by name, phone, email, service..."
                      value={leadSearch}
                      onChange={(e) => setLeadSearch(e.target.value)}
                      className="w-full pl-9 pr-4 py-2 text-xs bg-card border border-border-color rounded-lg focus:outline-none focus:ring-1 focus:ring-primary text-gray-800 dark:text-gray-100"
                    />
                  </div>
                  <select
                    value={leadStatusFilter}
                    onChange={(e) => setLeadStatusFilter(e.target.value)}
                    className="text-xs py-2 px-3 border border-border-color bg-card rounded-lg focus:outline-none text-gray-600 dark:text-gray-300"
                  >
                    <option value="All">All Statuses</option>
                    <option value="New">New</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>

                <button
                  onClick={handleExportCSV}
                  className="bg-green-600 hover:bg-green-700 text-white text-xs font-bold px-4 py-2.5 rounded-lg flex items-center space-x-2 shadow cursor-pointer self-start sm:self-auto"
                >
                  <Download size={14} />
                  <span>Export CSV</span>
                </button>
              </div>

              {/* Table list */}
              <div className="bg-card border border-border-color rounded-2xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-b border-border-color">
                        <th className="p-4 font-bold">Submission</th>
                        <th className="p-4 font-bold">Customer</th>
                        <th className="p-4 font-bold">Trip Specs</th>
                        <th className="p-4 font-bold">Message</th>
                        <th className="p-4 font-bold">Status</th>
                        <th className="p-4 font-bold text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-color">
                      {filteredLeads.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="p-10 text-center text-gray-400">
                            No matching customer leads found.
                          </td>
                        </tr>
                      ) : (
                        filteredLeads.map((lead) => (
                          <tr key={lead.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/10">
                            <td className="p-4 flex flex-col space-y-1">
                              <span className="font-bold text-gray-800 dark:text-white">{lead.date}</span>
                              <span className="text-gray-400">{lead.time}</span>
                            </td>
                            <td className="p-4 space-y-1">
                              <div className="font-bold text-gray-800 dark:text-white">{lead.name}</div>
                              <div className="text-gray-500 flex flex-col">
                                <span>{lead.phone} {lead.whatsApp && <span className="text-[10px] text-green-500 font-semibold">(WA)</span>}</span>
                                <span>{lead.email}</span>
                              </div>
                            </td>
                            <td className="p-4 space-y-1">
                              <div className="font-semibold text-primary dark:text-accent">{lead.service}</div>
                              <div className="text-gray-500 flex flex-col">
                                <span>Dest: {lead.destination}</span>
                                <span>Date: {lead.travelDate || "Flexible"}</span>
                                {(lead.adults || lead.children) && (
                                  <span>Pax: {lead.adults || 0} Ad / {lead.children || 0} Ch</span>
                                )}
                              </div>
                            </td>
                            <td className="p-4 max-w-xs">
                              <p className="line-clamp-3 text-gray-500 leading-relaxed">{lead.message || "-"}</p>
                            </td>
                            <td className="p-4">
                              <select
                                value={lead.status}
                                onChange={(e) => handleLeadStatusChange(lead.id, e.target.value)}
                                className={`text-[10px] font-bold px-2 py-1 rounded-full border focus:outline-none cursor-pointer ${
                                  lead.status === "New"
                                    ? "bg-blue-500/10 border-blue-500/30 text-blue-600 dark:text-blue-400"
                                    : lead.status === "Contacted"
                                    ? "bg-yellow-500/10 border-yellow-500/30 text-yellow-600 dark:text-yellow-450"
                                    : lead.status === "Completed"
                                    ? "bg-green-500/10 border-green-500/30 text-green-600 dark:text-green-400"
                                    : "bg-red-500/10 border-red-500/30 text-red-600 dark:text-red-400"
                                }`}
                              >
                                <option value="New">New</option>
                                <option value="Contacted">Contacted</option>
                                <option value="Completed">Completed</option>
                                <option value="Cancelled">Cancelled</option>
                              </select>
                            </td>
                            <td className="p-4 text-center">
                              <button
                                onClick={() => handleLeadDelete(lead.id)}
                                className="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-500/10 transition-colors cursor-pointer"
                                title="Delete Lead Record"
                              >
                                <Trash2 size={16} />
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* EDITORS FOR OTHER RESOURCES: Banners, Offers, Destinations, Services, Blogs, FAQs */}
          {activeTab !== "leads" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400">
                  Total Items: {
                    activeTab === "banners" ? banners.length :
                    activeTab === "offers" ? offers.length :
                    activeTab === "destinations" ? destinations.length :
                    activeTab === "services" ? services.length :
                    activeTab === "blogs" ? blogs.length : faqs.length
                  }
                </h2>
                <button
                  onClick={() => openEditorModal("add")}
                  className="bg-primary hover:bg-primary-hover text-white text-xs font-bold px-4 py-2 rounded-lg flex items-center space-x-1 shadow cursor-pointer hover-lift"
                >
                  <Plus size={14} />
                  <span>Add New Item</span>
                </button>
              </div>

              {/* Resource catalog preview tables */}
              <div className="bg-card border border-border-color rounded-2xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-b border-border-color">
                        <th className="p-4 font-bold">Content Detail</th>
                        <th className="p-4 font-bold">Configuration</th>
                        <th className="p-4 font-bold text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-color">
                      {activeTab === "banners" && banners.map((item) => (
                        <tr key={item.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/10">
                          <td className="p-4 flex items-center space-x-4">
                            <div className="h-12 w-20 rounded bg-cover bg-center shrink-0 border border-border-color" style={{ backgroundImage: `url('${item.imageUrl}')` }} />
                            <div>
                              <div className="font-bold text-gray-800 dark:text-white">{item.title}</div>
                              <div className="text-gray-500">{item.subtitle}</div>
                            </div>
                          </td>
                          <td className="p-4">
                            <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${item.active ? "bg-green-500/10 text-green-600 border border-green-500/20" : "bg-gray-200 text-gray-600"}`}>
                              {item.active ? "Active Banner" : "Hidden"}
                            </span>
                          </td>
                          <td className="p-4 text-center space-x-2">
                            <button onClick={() => openEditorModal("edit", item)} className="text-primary hover:text-primary-hover p-1.5 rounded hover:bg-primary/10 cursor-pointer"><Edit2 size={14} /></button>
                            <button onClick={() => handleDeleteResource(item.id)} className="text-red-500 hover:text-red-750 p-1.5 rounded hover:bg-red-500/10 cursor-pointer"><Trash2 size={14} /></button>
                          </td>
                        </tr>
                      ))}

                      {activeTab === "offers" && offers.map((item) => (
                        <tr key={item.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/10">
                          <td className="p-4 flex items-center space-x-4">
                            <div className="h-12 w-20 rounded bg-cover bg-center shrink-0 border border-border-color" style={{ backgroundImage: `url('${item.imageUrl}')` }} />
                            <div>
                              <div className="font-bold text-gray-800 dark:text-white">{item.title}</div>
                              <p className="text-gray-500 line-clamp-1">{item.description}</p>
                            </div>
                          </td>
                          <td className="p-4 flex flex-col space-y-1">
                            <span className="font-semibold text-red-500">Expires: {item.expiryDate}</span>
                            <span className="text-gray-400">{item.buttonText}</span>
                          </td>
                          <td className="p-4 text-center space-x-2">
                            <button onClick={() => openEditorModal("edit", item)} className="text-primary hover:text-primary-hover p-1.5 rounded hover:bg-primary/10 cursor-pointer"><Edit2 size={14} /></button>
                            <button onClick={() => handleDeleteResource(item.id)} className="text-red-500 hover:text-red-750 p-1.5 rounded hover:bg-red-500/10 cursor-pointer"><Trash2 size={14} /></button>
                          </td>
                        </tr>
                      ))}

                      {activeTab === "destinations" && destinations.map((item) => (
                        <tr key={item.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/10">
                          <td className="p-4 flex items-center space-x-4">
                            <div className="h-12 w-20 rounded bg-cover bg-center shrink-0 border border-border-color" style={{ backgroundImage: `url('${item.imageUrl}')` }} />
                            <div>
                              <div className="font-bold text-gray-800 dark:text-white">{item.name}</div>
                              <p className="text-gray-500 line-clamp-1">{item.shortDescription}</p>
                            </div>
                          </td>
                          <td className="p-4">
                            <span className="font-extrabold text-primary dark:text-accent">From {item.price}</span>
                          </td>
                          <td className="p-4 text-center space-x-2">
                            <button onClick={() => openEditorModal("edit", item)} className="text-primary hover:text-primary-hover p-1.5 rounded hover:bg-primary/10 cursor-pointer"><Edit2 size={14} /></button>
                            <button onClick={() => handleDeleteResource(item.id)} className="text-red-500 hover:text-red-750 p-1.5 rounded hover:bg-red-500/10 cursor-pointer"><Trash2 size={14} /></button>
                          </td>
                        </tr>
                      ))}

                      {activeTab === "services" && services.map((item) => (
                        <tr key={item.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/10">
                          <td className="p-4 flex items-center space-x-4">
                            <div className="h-12 w-20 rounded bg-cover bg-center shrink-0 border border-border-color" style={{ backgroundImage: `url('${item.imageUrl}')` }} />
                            <div>
                              <div className="font-bold text-gray-800 dark:text-white">{item.title}</div>
                              <p className="text-gray-500 line-clamp-1">{item.description}</p>
                            </div>
                          </td>
                          <td className="p-4">
                            <span className="font-semibold text-gray-500">Icon: {item.iconName}</span>
                          </td>
                          <td className="p-4 text-center space-x-2">
                            <button onClick={() => openEditorModal("edit", item)} className="text-primary hover:text-primary-hover p-1.5 rounded hover:bg-primary/10 cursor-pointer"><Edit2 size={14} /></button>
                            <button onClick={() => handleDeleteResource(item.id)} className="text-red-500 hover:text-red-750 p-1.5 rounded hover:bg-red-500/10 cursor-pointer"><Trash2 size={14} /></button>
                          </td>
                        </tr>
                      ))}

                      {activeTab === "blogs" && blogs.map((item) => (
                        <tr key={item.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/10">
                          <td className="p-4 flex items-center space-x-4">
                            <div className="h-12 w-20 rounded bg-cover bg-center shrink-0 border border-border-color" style={{ backgroundImage: `url('${item.imageUrl}')` }} />
                            <div>
                              <div className="font-bold text-gray-800 dark:text-white">{item.title}</div>
                              <p className="text-gray-400">slug: {item.slug}</p>
                            </div>
                          </td>
                          <td className="p-4 flex flex-col space-y-1">
                            <span className="font-semibold text-gray-600 dark:text-gray-300">By {item.author}</span>
                            <span className="text-gray-400">{new Date(item.createdAt).toLocaleDateString()}</span>
                          </td>
                          <td className="p-4 text-center space-x-2">
                            <button onClick={() => openEditorModal("edit", item)} className="text-primary hover:text-primary-hover p-1.5 rounded hover:bg-primary/10 cursor-pointer"><Edit2 size={14} /></button>
                            <button onClick={() => handleDeleteResource(item.id)} className="text-red-500 hover:text-red-750 p-1.5 rounded hover:bg-red-500/10 cursor-pointer"><Trash2 size={14} /></button>
                          </td>
                        </tr>
                      ))}

                      {activeTab === "faqs" && faqs.map((item) => (
                        <tr key={item.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/10">
                          <td className="p-4 space-y-1">
                            <div className="font-bold text-gray-800 dark:text-white">{item.question}</div>
                            <p className="text-gray-500 line-clamp-1">{item.answer}</p>
                          </td>
                          <td className="p-4">
                            <span className="bg-primary/10 text-primary border border-primary/20 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">{item.category}</span>
                          </td>
                          <td className="p-4 text-center space-x-2">
                            <button onClick={() => openEditorModal("edit", item)} className="text-primary hover:text-primary-hover p-1.5 rounded hover:bg-primary/10 cursor-pointer"><Edit2 size={14} /></button>
                            <button onClick={() => handleDeleteResource(item.id)} className="text-red-500 hover:text-red-750 p-1.5 rounded hover:bg-red-500/10 cursor-pointer"><Trash2 size={14} /></button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

        </div>
      </main>

      {/* DYNAMIC FORM MODAL EDITORS */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => setIsModalOpen(false)} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          
          <div className="relative w-full max-w-lg bg-background border border-border-color rounded-2xl shadow-2xl p-6 sm:p-8 z-10 overflow-y-auto max-h-[90vh]">
            <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white capitalize">
              {modalType} {activeTab.slice(0, -1)}
            </h3>

            <form onSubmit={handleFormSubmit} className="space-y-4 text-xs">
              
              {/* FIELD FORM WRAPPING DEPENDING ON RESOURCE */}
              {activeTab === "banners" && (
                <>
                  <div>
                    <label className="block font-bold text-gray-600 dark:text-gray-400 mb-1">Slide Title</label>
                    <input type="text" required value={formFields.title || ""} onChange={(e) => setFormFields({...formFields, title: e.target.value})} className="w-full p-2.5 border border-border-color bg-card rounded-lg focus:outline-none text-gray-800 dark:text-gray-100" />
                  </div>
                  <div>
                    <label className="block font-bold text-gray-600 dark:text-gray-400 mb-1">Subtitle</label>
                    <input type="text" required value={formFields.subtitle || ""} onChange={(e) => setFormFields({...formFields, subtitle: e.target.value})} className="w-full p-2.5 border border-border-color bg-card rounded-lg focus:outline-none text-gray-800 dark:text-gray-100" />
                  </div>
                </>
              )}

              {activeTab === "offers" && (
                <>
                  <div>
                    <label className="block font-bold text-gray-600 dark:text-gray-400 mb-1">Offer Title</label>
                    <input type="text" required value={formFields.title || ""} onChange={(e) => setFormFields({...formFields, title: e.target.value})} className="w-full p-2.5 border border-border-color bg-card rounded-lg focus:outline-none text-gray-800 dark:text-gray-100" />
                  </div>
                  <div>
                    <label className="block font-bold text-gray-600 dark:text-gray-400 mb-1">Offer Description</label>
                    <textarea rows={3} required value={formFields.description || ""} onChange={(e) => setFormFields({...formFields, description: e.target.value})} className="w-full p-2.5 border border-border-color bg-card rounded-lg focus:outline-none text-gray-800 dark:text-gray-100" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-gray-600 dark:text-gray-400 mb-1">Expiry Date</label>
                      <input type="date" required value={formFields.expiryDate || ""} onChange={(e) => setFormFields({...formFields, expiryDate: e.target.value})} className="w-full p-2.5 border border-border-color bg-card rounded-lg focus:outline-none text-gray-800 dark:text-gray-100" />
                    </div>
                    <div>
                      <label className="block font-bold text-gray-600 dark:text-gray-400 mb-1">Button Text</label>
                      <input type="text" required value={formFields.buttonText || ""} onChange={(e) => setFormFields({...formFields, buttonText: e.target.value})} className="w-full p-2.5 border border-border-color bg-card rounded-lg focus:outline-none text-gray-800 dark:text-gray-100" />
                    </div>
                  </div>
                </>
              )}

              {activeTab === "destinations" && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-gray-600 dark:text-gray-400 mb-1">Destination Name</label>
                      <input type="text" required value={formFields.name || ""} onChange={(e) => setFormFields({...formFields, name: e.target.value})} className="w-full p-2.5 border border-border-color bg-card rounded-lg focus:outline-none text-gray-800 dark:text-gray-100" />
                    </div>
                    <div>
                      <label className="block font-bold text-gray-600 dark:text-gray-400 mb-1">Starting Price (e.g. AED 499)</label>
                      <input type="text" required value={formFields.price || ""} onChange={(e) => setFormFields({...formFields, price: e.target.value})} className="w-full p-2.5 border border-border-color bg-card rounded-lg focus:outline-none text-gray-800 dark:text-gray-100" />
                    </div>
                  </div>
                  <div>
                    <label className="block font-bold text-gray-600 dark:text-gray-400 mb-1">Short Description</label>
                    <input type="text" required value={formFields.shortDescription || ""} onChange={(e) => setFormFields({...formFields, shortDescription: e.target.value})} className="w-full p-2.5 border border-border-color bg-card rounded-lg focus:outline-none text-gray-800 dark:text-gray-100" />
                  </div>
                  <div>
                    <label className="block font-bold text-gray-600 dark:text-gray-400 mb-1">Full Itinerary / Details</label>
                    <textarea rows={4} required value={formFields.details || ""} onChange={(e) => setFormFields({...formFields, details: e.target.value})} className="w-full p-2.5 border border-border-color bg-card rounded-lg focus:outline-none text-gray-800 dark:text-gray-100" />
                  </div>
                </>
              )}

              {activeTab === "services" && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-gray-600 dark:text-gray-400 mb-1">Service Title</label>
                      <input type="text" required value={formFields.title || ""} onChange={(e) => setFormFields({...formFields, title: e.target.value})} className="w-full p-2.5 border border-border-color bg-card rounded-lg focus:outline-none text-gray-800 dark:text-gray-100" />
                    </div>
                    <div>
                      <label className="block font-bold text-gray-600 dark:text-gray-400 mb-1">Lucide Icon Name</label>
                      <input type="text" required value={formFields.iconName || ""} onChange={(e) => setFormFields({...formFields, iconName: e.target.value})} className="w-full p-2.5 border border-border-color bg-card rounded-lg focus:outline-none text-gray-800 dark:text-gray-100" />
                    </div>
                  </div>
                  <div>
                    <label className="block font-bold text-gray-600 dark:text-gray-400 mb-1">Short Description</label>
                    <input type="text" required value={formFields.description || ""} onChange={(e) => setFormFields({...formFields, description: e.target.value})} className="w-full p-2.5 border border-border-color bg-card rounded-lg focus:outline-none text-gray-800 dark:text-gray-100" />
                  </div>
                  <div>
                    <label className="block font-bold text-gray-600 dark:text-gray-400 mb-1">Detailed Guidelines</label>
                    <textarea rows={4} required value={formFields.details || ""} onChange={(e) => setFormFields({...formFields, details: e.target.value})} className="w-full p-2.5 border border-border-color bg-card rounded-lg focus:outline-none text-gray-800 dark:text-gray-100" />
                  </div>
                </>
              )}

              {activeTab === "blogs" && (
                <>
                  <div>
                    <label className="block font-bold text-gray-600 dark:text-gray-400 mb-1">Blog Title</label>
                    <input type="text" required value={formFields.title || ""} onChange={(e) => setFormFields({...formFields, title: e.target.value})} className="w-full p-2.5 border border-border-color bg-card rounded-lg focus:outline-none text-gray-800 dark:text-gray-100" />
                  </div>
                  <div>
                    <label className="block font-bold text-gray-600 dark:text-gray-400 mb-1">Author Name</label>
                    <input type="text" required value={formFields.author || ""} onChange={(e) => setFormFields({...formFields, author: e.target.value})} className="w-full p-2.5 border border-border-color bg-card rounded-lg focus:outline-none text-gray-800 dark:text-gray-100" />
                  </div>
                  <div>
                    <label className="block font-bold text-gray-600 dark:text-gray-400 mb-1">Article Content</label>
                    <textarea rows={6} required value={formFields.content || ""} onChange={(e) => setFormFields({...formFields, content: e.target.value})} className="w-full p-2.5 border border-border-color bg-card rounded-lg focus:outline-none text-gray-800 dark:text-gray-100 font-sans" />
                  </div>
                </>
              )}

              {activeTab === "faqs" && (
                <>
                  <div>
                    <label className="block font-bold text-gray-600 dark:text-gray-400 mb-1">FAQ Category</label>
                    <select value={formFields.category || "Visa"} onChange={(e) => setFormFields({...formFields, category: e.target.value})} className="w-full p-2.5 border border-border-color bg-card rounded-lg focus:outline-none text-gray-600 dark:text-gray-300">
                      <option value="Visa">Visa Questions</option>
                      <option value="Booking">Travel Bookings</option>
                      <option value="Refund">Refund Policy</option>
                      <option value="General">General Travel FAQ</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-bold text-gray-600 dark:text-gray-400 mb-1">Question</label>
                    <input type="text" required value={formFields.question || ""} onChange={(e) => setFormFields({...formFields, question: e.target.value})} className="w-full p-2.5 border border-border-color bg-card rounded-lg focus:outline-none text-gray-800 dark:text-gray-100" />
                  </div>
                  <div>
                    <label className="block font-bold text-gray-600 dark:text-gray-400 mb-1">Answer</label>
                    <textarea rows={4} required value={formFields.answer || ""} onChange={(e) => setFormFields({...formFields, answer: e.target.value})} className="w-full p-2.5 border border-border-color bg-card rounded-lg focus:outline-none text-gray-800 dark:text-gray-100" />
                  </div>
                </>
              )}

              {/* SHARED IMAGE FILE UPLOADER FOR MEDIA RESOURCES */}
              {activeTab !== "faqs" && (
                <div className="border-t border-border-color pt-4 space-y-2">
                  <span className="block font-bold text-gray-600 dark:text-gray-400">Media Cover Image</span>
                  <div className="flex items-center space-x-3">
                    <input
                      type="text"
                      placeholder="Image URL (Manual or upload below)"
                      value={formFields.imageUrl || ""}
                      onChange={(e) => setFormFields({ ...formFields, imageUrl: e.target.value })}
                      className="w-full p-2.5 border border-border-color bg-card rounded-lg focus:outline-none text-gray-800 dark:text-gray-100"
                    />
                    <label className="bg-primary hover:bg-primary-hover text-white p-2.5 rounded-lg cursor-pointer shrink-0 shadow flex items-center justify-center">
                      {uploadProgress ? (
                        <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      ) : (
                        <Upload size={16} />
                      )}
                      <input type="file" onChange={handleImageUpload} className="hidden" accept="image/*" />
                    </label>
                  </div>
                  {formFields.imageUrl && (
                    <div className="h-20 w-32 rounded bg-cover bg-center border border-border-color shadow-inner" style={{ backgroundImage: `url('${formFields.imageUrl}')` }} />
                  )}
                </div>
              )}

              {/* Status active field toggle for banners */}
              {activeTab === "banners" && (
                <div className="flex items-center space-x-2 pt-2">
                  <input
                    type="checkbox"
                    id="active-banner-check"
                    checked={!!formFields.active}
                    onChange={(e) => setFormFields({ ...formFields, active: e.target.checked })}
                    className="rounded text-primary focus:ring-primary h-4 w-4 accent-primary cursor-pointer"
                  />
                  <label htmlFor="active-banner-check" className="text-gray-600 dark:text-gray-400 font-semibold cursor-pointer">
                    Enable Banner active status on slider.
                  </label>
                </div>
              )}

              {/* Submit Buttons */}
              <div className="flex justify-end space-x-3 pt-6 border-t border-border-color">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-border-color hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-primary hover:bg-primary-hover text-white rounded-lg shadow-md transition-colors cursor-pointer"
                >
                  Save Item
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
