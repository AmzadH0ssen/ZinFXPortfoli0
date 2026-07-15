"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  featured: boolean;
}

export interface ServiceItem {
  id: string;
  name: string;
  price: number;
  description: string;
  features: string[];
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  message: string;
  quizResult?: string;
  date: string;
  read: boolean;
}

interface AppState {
  portfolio: PortfolioItem[];
  services: ServiceItem[];
  inquiries: Inquiry[];
  isAdmin: boolean;
}

const defaultPortfolio: PortfolioItem[] = [
  {
    id: "1",
    title: "GreenLeaf Brand Identity",
    category: "Logo & Branding",
    description: "Complete brand identity for an eco-friendly startup including logo, color palette, and brand guidelines.",
    image: "https://images.unsplash.com/photo-1634942537034-2531766767d1?w=600&h=400&fit=crop",
    featured: true,
  },
  {
    id: "2",
    title: "TechNova App UI",
    category: "UI/UX",
    description: "Modern mobile app interface design for a tech startup focusing on clean UX flows.",
    image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600&h=400&fit=crop",
    featured: true,
  },
  {
    id: "3",
    title: "UrbanBite Social Campaign",
    category: "Social Media",
    description: "Instagram and Facebook campaign visuals for a premium restaurant chain.",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&h=400&fit=crop",
    featured: false,
  },
  {
    id: "4",
    title: "Horizon Festival Poster",
    category: "Print Design",
    description: "Event poster and print collateral design for an annual music and arts festival.",
    image: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=600&h=400&fit=crop",
    featured: true,
  },
  {
    id: "5",
    title: "LuxeWatch Rebrand",
    category: "Logo & Branding",
    description: "Full rebranding project for a luxury watchmaker — logo refinement, packaging, and collateral.",
    image: "https://images.unsplash.com/photo-1523726491678-bf852e717f6a?w=600&h=400&fit=crop",
    featured: false,
  },
  {
    id: "6",
    title: "FitPulse Dashboard",
    category: "UI/UX",
    description: "Fitness tracking dashboard with data visualization and motivational design elements.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
    featured: true,
  },
  {
    id: "7",
    title: "EcoWear Instagram",
    category: "Social Media",
    description: "Social media content strategy and visual design for sustainable fashion brand.",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&h=400&fit=crop",
    featured: false,
  },
  {
    id: "8",
    title: "Artisan Coffee Menu",
    category: "Print Design",
    description: "Menu design and brand collateral for a specialty coffee roaster.",
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600&h=400&fit=crop",
    featured: false,
  },
];

const defaultServices: ServiceItem[] = [
  {
    id: "s1",
    name: "Logo & Brand Identity",
    price: 499,
    description: "Complete brand identity package for startups and businesses.",
    features: ["3 Logo Concepts", "Brand Color Palette", "Typography Guide", "Business Card Design", "Brand Guidelines PDF"],
  },
  {
    id: "s2",
    name: "Social Media Package",
    price: 299,
    description: "Monthly social media design package to keep your brand active.",
    features: ["20 Post Designs", "5 Story Templates", "Profile & Cover Art", "Content Calendar", "2 Revision Rounds"],
  },
  {
    id: "s3",
    name: "UI/UX Design",
    price: 799,
    description: "User interface and experience design for web and mobile apps.",
    features: ["Wireframing", "High-Fidelity Mockups", "Interactive Prototype", "Design System", "User Testing Report"],
  },
  {
    id: "s4",
    name: "Print Design",
    price: 199,
    description: "Professional print materials for offline marketing.",
    features: ["Brochure/Flyer Design", "Poster Design", "3 Concepts", "Print-Ready Files", "2 Revision Rounds"],
  },
];

const defaultInquiries: Inquiry[] = [
  {
    id: "inq1",
    name: "Rahim Ahmed",
    email: "rahim@example.com",
    message: "Hi, I need a complete brand identity for my new tech startup. Can you help?",
    date: "2026-07-10",
    read: false,
  },
  {
    id: "inq2",
    name: "Sara Khan",
    email: "sara@example.com",
    message: "I'd like to discuss a social media design package for my boutique. What's the turnaround time?",
    quizResult: "Minimalist Modern",
    date: "2026-07-12",
    read: true,
  },
];

interface AppContextType extends AppState {
  setPortfolio: (items: PortfolioItem[]) => void;
  addPortfolio: (item: PortfolioItem) => void;
  updatePortfolio: (id: string, item: Partial<PortfolioItem>) => void;
  deletePortfolio: (id: string) => void;
  setServices: (items: ServiceItem[]) => void;
  updateService: (id: string, item: Partial<ServiceItem>) => void;
  addInquiry: (item: Inquiry) => void;
  markInquiryRead: (id: string) => void;
  deleteInquiry: (id: string) => void;
  login: (password: string) => boolean;
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const ADMIN_PASSWORD = "zinfx2026";

export function AppProvider({ children }: { children: ReactNode }) {
  const [portfolio, setPortfolioState] = useState<PortfolioItem[]>(defaultPortfolio);
  const [services, setServicesState] = useState<ServiceItem[]>(defaultServices);
  const [inquiries, setInquiriesState] = useState<Inquiry[]>(defaultInquiries);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const savedPortfolio = localStorage.getItem("zinfx_portfolio");
    const savedServices = localStorage.getItem("zinfx_services");
    const savedInquiries = localStorage.getItem("zinfx_inquiries");
    const savedAdmin = localStorage.getItem("zinfx_admin");
    if (savedPortfolio) setPortfolioState(JSON.parse(savedPortfolio));
    if (savedServices) setServicesState(JSON.parse(savedServices));
    if (savedInquiries) setInquiriesState(JSON.parse(savedInquiries));
    if (savedAdmin === "true") setIsAdmin(true);
  }, []);

  const setPortfolio = (items: PortfolioItem[]) => {
    setPortfolioState(items);
    localStorage.setItem("zinfx_portfolio", JSON.stringify(items));
  };

  const addPortfolio = (item: PortfolioItem) => {
    const updated = [...portfolio, item];
    setPortfolioState(updated);
    localStorage.setItem("zinfx_portfolio", JSON.stringify(updated));
  };

  const updatePortfolio = (id: string, partial: Partial<PortfolioItem>) => {
    const updated = portfolio.map((p) => (p.id === id ? { ...p, ...partial } : p));
    setPortfolioState(updated);
    localStorage.setItem("zinfx_portfolio", JSON.stringify(updated));
  };

  const deletePortfolio = (id: string) => {
    const updated = portfolio.filter((p) => p.id !== id);
    setPortfolioState(updated);
    localStorage.setItem("zinfx_portfolio", JSON.stringify(updated));
  };

  const setServices = (items: ServiceItem[]) => {
    setServicesState(items);
    localStorage.setItem("zinfx_services", JSON.stringify(items));
  };

  const updateService = (id: string, partial: Partial<ServiceItem>) => {
    const updated = services.map((s) => (s.id === id ? { ...s, ...partial } : s));
    setServicesState(updated);
    localStorage.setItem("zinfx_services", JSON.stringify(updated));
  };

  const addInquiry = (item: Inquiry) => {
    const updated = [item, ...inquiries];
    setInquiriesState(updated);
    localStorage.setItem("zinfx_inquiries", JSON.stringify(updated));
  };

  const markInquiryRead = (id: string) => {
    const updated = inquiries.map((i) => (i.id === id ? { ...i, read: true } : i));
    setInquiriesState(updated);
    localStorage.setItem("zinfx_inquiries", JSON.stringify(updated));
  };

  const deleteInquiry = (id: string) => {
    const updated = inquiries.filter((i) => i.id !== id);
    setInquiriesState(updated);
    localStorage.setItem("zinfx_inquiries", JSON.stringify(updated));
  };

  const login = (password: string) => {
    if (password === ADMIN_PASSWORD) {
      setIsAdmin(true);
      localStorage.setItem("zinfx_admin", "true");
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAdmin(false);
    localStorage.removeItem("zinfx_admin");
  };

  return (
    <AppContext.Provider
      value={{
        portfolio,
        services,
        inquiries,
        isAdmin,
        setPortfolio,
        addPortfolio,
        updatePortfolio,
        deletePortfolio,
        setServices,
        updateService,
        addInquiry,
        markInquiryRead,
        deleteInquiry,
        login,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
}
