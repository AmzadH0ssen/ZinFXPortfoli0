"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Image,
  DollarSign,
  Mail,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  X,
  Save,
  ChevronLeft,
  Eye,
  EyeOff,
  ExternalLink,
} from "lucide-react";
import { useApp, PortfolioItem, ServiceItem } from "@/lib/store";

type Tab = "dashboard" | "portfolio" | "services" | "inquiries";

export default function AdminDashboard() {
  const { isAdmin, logout, portfolio, services, inquiries, addPortfolio, updatePortfolio, deletePortfolio, updateService, markInquiryRead, deleteInquiry } = useApp();
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("dashboard");
  const [editingPortfolio, setEditingPortfolio] = useState<PortfolioItem | null>(null);
  const [editingService, setEditingService] = useState<ServiceItem | null>(null);
  const [showAddPortfolio, setShowAddPortfolio] = useState(false);

  useEffect(() => {
    if (!isAdmin) router.push("/admin/login");
  }, [isAdmin, router]);

  if (!isAdmin) return null;

  const unreadCount = inquiries.filter((i) => !i.read).length;

  return (
    <div className="min-h-screen bg-zinfx-darkest">
      {/* Top bar */}
      <header className="glass border-b border-zinfx-medium/30 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a href="/" className="flex items-center gap-2 text-zinfx-white/50 hover:text-zinfx-mint transition-colors">
              <ChevronLeft size={18} />
              <span className="text-sm">Back to Site</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-zinfx-white/50">Welcome, Amzad</span>
            <button
              onClick={() => { logout(); router.push("/"); }}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-zinfx-white/50 hover:text-red-400 hover:bg-red-400/10 transition-all"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <aside className="md:w-56 flex-shrink-0">
          <nav className="space-y-1">
            {([
              { id: "dashboard" as Tab, label: "Dashboard", icon: LayoutDashboard },
              { id: "portfolio" as Tab, label: "Portfolio", icon: Image },
              { id: "services" as Tab, label: "Services", icon: DollarSign },
              { id: "inquiries" as Tab, label: "Inquiries", icon: Mail, badge: unreadCount },
            ]).map((item) => (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  tab === item.id
                    ? "bg-zinfx-mint/10 text-zinfx-mint border border-zinfx-mint/20"
                    : "text-zinfx-white/50 hover:text-zinfx-white hover:bg-zinfx-medium/20"
                }`}
              >
                <item.icon size={18} />
                {item.label}
                {item.badge ? (
                  <span className="ml-auto px-2 py-0.5 rounded-full bg-zinfx-mint text-zinfx-darkest text-xs font-bold">
                    {item.badge}
                  </span>
                ) : null}
              </button>
            ))}
          </nav>
        </aside>

        {/* Main content */}
        <main className="flex-1 min-w-0">
          <AnimatePresence mode="wait">
            {tab === "dashboard" && (
              <motion.div key="dash" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <h2 className="text-2xl font-bold text-zinfx-white mb-6">Dashboard</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                  {[
                    { label: "Portfolio Items", value: portfolio.length, color: "text-zinfx-mint" },
                    { label: "Active Services", value: services.length, color: "text-zinfx-mint" },
                    { label: "Inquiries", value: inquiries.length, color: "text-zinfx-mint", badge: unreadCount > 0 ? `${unreadCount} new` : undefined },
                  ].map((stat) => (
                    <div key={stat.label} className="glass rounded-xl p-5">
                      <p className="text-sm text-zinfx-white/50 mb-1">{stat.label}</p>
                      <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
                      {stat.badge && (
                        <p className="text-xs text-zinfx-mint/70 mt-1">{stat.badge}</p>
                      )}
                    </div>
                  ))}
                </div>

                <div className="glass rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-zinfx-white mb-4">Recent Inquiries</h3>
                  {inquiries.length === 0 ? (
                    <p className="text-sm text-zinfx-white/40">No inquiries yet.</p>
                  ) : (
                    <div className="space-y-3">
                      {inquiries.slice(0, 5).map((inq) => (
                        <div key={inq.id} className={`flex items-start justify-between p-4 rounded-lg ${inq.read ? "bg-zinfx-dark/30" : "bg-zinfx-medium/20 border border-zinfx-mint/10"}`}>
                          <div>
                            <p className="text-sm font-medium text-zinfx-white">{inq.name}</p>
                            <p className="text-xs text-zinfx-white/40">{inq.email} &middot; {inq.date}</p>
                            <p className="text-sm text-zinfx-white/60 mt-1 line-clamp-1">{inq.message}</p>
                            {inq.quizResult && (
                              <p className="text-xs text-zinfx-mint/70 mt-1">Quiz: {inq.quizResult}</p>
                            )}
                          </div>
                          {!inq.read && (
                            <button onClick={() => markInquiryRead(inq.id)} className="text-zinfx-mint/50 hover:text-zinfx-mint transition-colors">
                              <Eye size={16} />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {tab === "portfolio" && (
              <motion.div key="port" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-zinfx-white">Portfolio</h2>
                  <button
                    onClick={() => { setShowAddPortfolio(true); setEditingPortfolio(null); }}
                    className="flex items-center gap-2 px-4 py-2 bg-zinfx-mint text-zinfx-darkest rounded-xl text-sm font-semibold hover:bg-zinfx-mint-light transition-all"
                  >
                    <Plus size={16} />
                    Add Project
                  </button>
                </div>

                <div className="space-y-3">
                  {portfolio.map((item) => (
                    <div key={item.id} className="glass rounded-xl p-4 flex items-center gap-4">
                      <img src={item.image} alt={item.title} className="w-20 h-14 rounded-lg object-cover flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-semibold text-zinfx-white truncate">{item.title}</h4>
                        <p className="text-xs text-zinfx-white/40">{item.category}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button onClick={() => { setEditingPortfolio(item); setShowAddPortfolio(true); }} className="p-2 rounded-lg text-zinfx-white/40 hover:text-zinfx-mint hover:bg-zinfx-medium/30 transition-all">
                          <Pencil size={14} />
                        </button>
                        <button onClick={() => deletePortfolio(item.id)} className="p-2 rounded-lg text-zinfx-white/40 hover:text-red-400 hover:bg-red-400/10 transition-all">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Add/Edit Modal */}
                <AnimatePresence>
                  {showAddPortfolio && (
                    <PortfolioModal
                      item={editingPortfolio}
                      onSave={(data) => {
                        if (editingPortfolio) {
                          updatePortfolio(editingPortfolio.id, data);
                        } else {
                          addPortfolio({ ...data, id: `port_${Date.now()}`, featured: false });
                        }
                        setShowAddPortfolio(false);
                        setEditingPortfolio(null);
                      }}
                      onClose={() => { setShowAddPortfolio(false); setEditingPortfolio(null); }}
                    />
                  )}
                </AnimatePresence>
              </motion.div>
            )}

            {tab === "services" && (
              <motion.div key="svc" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <h2 className="text-2xl font-bold text-zinfx-white mb-6">Services</h2>
                <div className="space-y-3">
                  {services.map((svc) => (
                    <div key={svc.id} className="glass rounded-xl p-5">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="text-sm font-semibold text-zinfx-white">{svc.name}</h4>
                          <p className="text-xs text-zinfx-white/40 mt-1">{svc.description}</p>
                          <p className="text-lg font-bold text-zinfx-mint mt-2">${svc.price}</p>
                          <div className="flex flex-wrap gap-1.5 mt-2">
                            {svc.features.map((f) => (
                              <span key={f} className="px-2 py-0.5 rounded bg-zinfx-medium/40 text-xs text-zinfx-white/50">{f}</span>
                            ))}
                          </div>
                        </div>
                        <button onClick={() => setEditingService(svc)} className="p-2 rounded-lg text-zinfx-white/40 hover:text-zinfx-mint hover:bg-zinfx-medium/30 transition-all">
                          <Pencil size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <AnimatePresence>
                  {editingService && (
                    <ServiceModal
                      service={editingService}
                      onSave={(data) => {
                        updateService(editingService.id, data);
                        setEditingService(null);
                      }}
                      onClose={() => setEditingService(null)}
                    />
                  )}
                </AnimatePresence>
              </motion.div>
            )}

            {tab === "inquiries" && (
              <motion.div key="inq" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <h2 className="text-2xl font-bold text-zinfx-white mb-6">Inquiries</h2>
                {inquiries.length === 0 ? (
                  <div className="glass rounded-xl p-12 text-center">
                    <Mail size={40} className="text-zinfx-white/20 mx-auto mb-4" />
                    <p className="text-zinfx-white/40">No inquiries yet.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {inquiries.map((inq) => (
                      <div key={inq.id} className={`glass rounded-xl p-5 ${!inq.read ? "border-l-2 border-l-zinfx-mint" : ""}`}>
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="flex items-center gap-3 mb-2">
                              <h4 className="text-sm font-semibold text-zinfx-white">{inq.name}</h4>
                              {!inq.read && <span className="px-2 py-0.5 rounded-full bg-zinfx-mint/20 text-zinfx-mint text-xs">New</span>}
                            </div>
                            <p className="text-xs text-zinfx-white/40">{inq.email} &middot; {inq.date}</p>
                            <p className="text-sm text-zinfx-white/70 mt-2">{inq.message}</p>
                            {inq.quizResult && (
                              <p className="text-xs text-zinfx-mint/70 mt-2">Quiz Result: {inq.quizResult}</p>
                            )}
                          </div>
                          <div className="flex items-center gap-1">
                            {!inq.read && (
                              <button onClick={() => markInquiryRead(inq.id)} className="p-2 rounded-lg text-zinfx-white/40 hover:text-zinfx-mint hover:bg-zinfx-medium/30 transition-all" title="Mark as read">
                                <Eye size={14} />
                              </button>
                            )}
                            <button onClick={() => deleteInquiry(inq.id)} className="p-2 rounded-lg text-zinfx-white/40 hover:text-red-400 hover:bg-red-400/10 transition-all" title="Delete">
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

function PortfolioModal({
  item,
  onSave,
  onClose,
}: {
  item: PortfolioItem | null;
  onSave: (data: Omit<PortfolioItem, "id">) => void;
  onClose: () => void;
}) {
  const [title, setTitle] = useState(item?.title || "");
  const [category, setCategory] = useState(item?.category || "Logo & Branding");
  const [description, setDescription] = useState(item?.description || "");
  const [image, setImage] = useState(item?.image || "");
  const [featured, setFeatured] = useState(item?.featured || false);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} className="w-full max-w-lg glass rounded-2xl p-6" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-zinfx-white">{item ? "Edit Project" : "Add Project"}</h3>
          <button onClick={onClose} className="p-2 rounded-lg text-zinfx-white/40 hover:text-zinfx-white transition-colors"><X size={18} /></button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="text-sm text-zinfx-white/60 mb-1 block">Title</label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-zinfx-dark border border-zinfx-medium/40 text-zinfx-white text-sm focus:border-zinfx-mint/50 focus:outline-none" placeholder="Project title" />
          </div>
          <div>
            <label className="text-sm text-zinfx-white/60 mb-1 block">Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-zinfx-dark border border-zinfx-medium/40 text-zinfx-white text-sm focus:border-zinfx-mint/50 focus:outline-none">
              {["Logo & Branding", "Social Media", "UI/UX", "Print Design"].map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="text-sm text-zinfx-white/60 mb-1 block">Image URL</label>
            <input value={image} onChange={(e) => setImage(e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-zinfx-dark border border-zinfx-medium/40 text-zinfx-white text-sm focus:border-zinfx-mint/50 focus:outline-none" placeholder="https://..." />
          </div>
          <div>
            <label className="text-sm text-zinfx-white/60 mb-1 block">Description</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} className="w-full px-4 py-2.5 rounded-xl bg-zinfx-dark border border-zinfx-medium/40 text-zinfx-white text-sm focus:border-zinfx-mint/50 focus:outline-none resize-none" placeholder="Project description" />
          </div>
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" checked={featured} onChange={(e) => setFeatured(e.target.checked)} className="w-4 h-4 accent-[#8eb69b]" />
            <span className="text-sm text-zinfx-white/60">Featured project</span>
          </label>
          <button onClick={() => onSave({ title, category, description, image, featured })} className="w-full py-3 bg-zinfx-mint text-zinfx-darkest font-semibold rounded-xl hover:bg-zinfx-mint-light transition-all flex items-center justify-center gap-2">
            <Save size={16} />
            {item ? "Save Changes" : "Add Project"}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ServiceModal({
  service,
  onSave,
  onClose,
}: {
  service: ServiceItem;
  onSave: (data: Partial<ServiceItem>) => void;
  onClose: () => void;
}) {
  const [name, setName] = useState(service.name);
  const [price, setPrice] = useState(String(service.price));
  const [description, setDescription] = useState(service.description);
  const [features, setFeatures] = useState(service.features.join("\n"));

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} className="w-full max-w-lg glass rounded-2xl p-6" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-zinfx-white">Edit Service</h3>
          <button onClick={onClose} className="p-2 rounded-lg text-zinfx-white/40 hover:text-zinfx-white transition-colors"><X size={18} /></button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="text-sm text-zinfx-white/60 mb-1 block">Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-zinfx-dark border border-zinfx-medium/40 text-zinfx-white text-sm focus:border-zinfx-mint/50 focus:outline-none" />
          </div>
          <div>
            <label className="text-sm text-zinfx-white/60 mb-1 block">Price ($)</label>
            <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-zinfx-dark border border-zinfx-medium/40 text-zinfx-white text-sm focus:border-zinfx-mint/50 focus:outline-none" />
          </div>
          <div>
            <label className="text-sm text-zinfx-white/60 mb-1 block">Description</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={2} className="w-full px-4 py-2.5 rounded-xl bg-zinfx-dark border border-zinfx-medium/40 text-zinfx-white text-sm focus:border-zinfx-mint/50 focus:outline-none resize-none" />
          </div>
          <div>
            <label className="text-sm text-zinfx-white/60 mb-1 block">Features (one per line)</label>
            <textarea value={features} onChange={(e) => setFeatures(e.target.value)} rows={5} className="w-full px-4 py-2.5 rounded-xl bg-zinfx-dark border border-zinfx-medium/40 text-zinfx-white text-sm focus:border-zinfx-mint/50 focus:outline-none resize-none font-mono" />
          </div>
          <button onClick={() => onSave({ name, price: Number(price), description, features: features.split("\n").filter(Boolean) })} className="w-full py-3 bg-zinfx-mint text-zinfx-darkest font-semibold rounded-xl hover:bg-zinfx-mint-light transition-all flex items-center justify-center gap-2">
            <Save size={16} />
            Save Changes
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
