import React, { createContext, useContext, useState, useEffect } from "react";
import { toast } from "sonner";
import {
  Screen,
  Category,
  DietaryTag,
  PortionSize,
  Flavor,
  CartItem,
  UserProfile,
  Order,
} from "../data/types";
import { FLAVORS, PORTION_OPTIONS } from "../data/flavors";

const DEFAULT_PROFILE: UserProfile = {
  name: "Elena Santos",
  email: "elena.santos@email.com",
  phone: "(11) 98765-4321",
  street: "R. dos Pinheiros, 1204",
  complement: "Apto 72",
  neighborhood: "Pinheiros",
  city: "São Paulo",
  savedCards: [
    {
      id: "card-1",
      brand: "visa",
      last4: "4242",
      expiry: "08/29",
    },
  ],
};

const INITIAL_HISTORY: Order[] = [
  {
    id: "MIM-1842",
    date: new Date(2026, 6, 31, 14, 23),
    items: [{ flavorId: 5, qty: 2, size: "copinho" }, { flavorId: 1, qty: 1, size: "copinho" }],
    total: 56,
    status: "entregue",
    paymentMethod: "pix",
    address: "R. dos Pinheiros, 1204, Apto 72 - Pinheiros, São Paulo",
  },
  {
    id: "MIM-2103",
    date: new Date(2026, 7, 6, 19, 45),
    items: [{ flavorId: 4, qty: 1, size: "pote-500" }, { flavorId: 2, qty: 1, size: "copinho" }],
    total: 82,
    status: "entregue",
    paymentMethod: "cartao",
    address: "R. dos Pinheiros, 1204, Apto 72 - Pinheiros, São Paulo",
  },
];

interface AppContextType {
  flavors: Flavor[];
  cart: CartItem[];
  cartCount: number;
  cartTotal: number;
  addToCart: (id: number, qty?: number, size?: PortionSize) => void;
  updateQty: (id: number, delta: number) => void;
  removeFromCart: (id: number) => void;
  clearCart: () => void;
  selectedFlavor: Flavor;
  setSelectedFlavor: (flavor: Flavor) => void;
  isFlavorModalOpen: boolean;
  setIsFlavorModalOpen: (open: boolean) => void;
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  isAddressModalOpen: boolean;
  setIsAddressModalOpen: (open: boolean) => void;
  activeScreen: Screen;
  setActiveScreen: (screen: Screen) => void;
  isMobileViewport: boolean;
  effectiveView: "desktop" | "mobile";
  profile: UserProfile;
  setProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
  orderHistory: Order[];
  lastOrder: Order | null;
  confirmOrder: (paymentMethod: "pix" | "cartao" | "voucher") => void;
  reorder: (orderId: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  searchHistory: string[];
  addSearchQuery: (q: string) => void;
  clearSearchHistory: () => void;
  removeSearchQuery: (q: string) => void;
  activeCategory: Category;
  setActiveCategory: (cat: Category) => void;
  dietaryFilter: DietaryTag | null;
  setDietaryFilter: (tag: DietaryTag | null) => void;
  filteredFlavors: Flavor[];
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [flavors] = useState<Flavor[]>(FLAVORS);
  const [selectedFlavor, setSelectedFlavor] = useState<Flavor>(FLAVORS[0]);
  const [isFlavorModalOpen, setIsFlavorModalOpen] = useState(false);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [activeScreen, setActiveScreen] = useState<Screen>("home");
  const [isMobileViewport, setIsMobileViewport] = useState(
    typeof window !== "undefined" ? window.innerWidth < 880 : false
  );

  // storageMode: LocalStorage state persistence
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem("mimo_cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [profile, setProfile] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem("mimo_profile");
      return saved ? JSON.parse(saved) : DEFAULT_PROFILE;
    } catch {
      return DEFAULT_PROFILE;
    }
  });

  const [orderHistory, setOrderHistory] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem("mimo_orderHistory");
      return saved ? JSON.parse(saved) : INITIAL_HISTORY;
    } catch {
      return INITIAL_HISTORY;
    }
  });

  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem("mimo_darkMode");
      if (saved !== null) {
        return saved === "true";
      }
      return typeof window !== "undefined"
        ? window.matchMedia("(prefers-color-scheme: dark)").matches
        : false;
    } catch {
      return false;
    }
  });

  const [lastOrder, setLastOrder] = useState<Order | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category>("todos");
  const [dietaryFilter, setDietaryFilter] = useState<DietaryTag | null>(null);

  const [searchHistory, setSearchHistory] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("mimo_searchHistory");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const addSearchQuery = (q: string) => {
    const trimmed = q.trim();
    if (!trimmed) return;
    setSearchHistory((prev) => {
      const filtered = prev.filter((item) => item.toLowerCase() !== trimmed.toLowerCase());
      const next = [trimmed, ...filtered].slice(0, 5);
      localStorage.setItem("mimo_searchHistory", JSON.stringify(next));
      return next;
    });
  };

  const removeSearchQuery = (q: string) => {
    setSearchHistory((prev) => {
      const next = prev.filter((item) => item !== q);
      localStorage.setItem("mimo_searchHistory", JSON.stringify(next));
      return next;
    });
  };

  const clearSearchHistory = () => {
    setSearchHistory([]);
    localStorage.removeItem("mimo_searchHistory");
  };

  // Sync to LocalStorage (storageMode)
  useEffect(() => {
    localStorage.setItem("mimo_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("mimo_profile", JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem("mimo_orderHistory", JSON.stringify(orderHistory));
  }, [orderHistory]);

  useEffect(() => {
    localStorage.setItem("mimo_darkMode", String(isDarkMode));
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode((prev) => !prev);

  // Responsive Breakpoint Detection (880px)
  useEffect(() => {
    const handleResize = () => {
      setIsMobileViewport(window.innerWidth < 880);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const effectiveView: "desktop" | "mobile" = isMobileViewport ? "mobile" : "desktop";

  // Calculations
  const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);

  const cartTotal = cart.reduce((acc, item) => {
    const f = flavors.find((flavor) => flavor.id === item.flavorId);
    if (!f) return acc;
    const sizeOpt = PORTION_OPTIONS.find((s) => s.id === (item.size || "copinho"));
    const pricePerUnit = Math.round(f.price * (sizeOpt ? sizeOpt.priceMultiplier : 1));
    return acc + pricePerUnit * item.qty;
  }, 0);

  // Filtered flavors
  const filteredFlavors = flavors.filter((f) => {
    const matchCat = activeCategory === "todos" || f.category === activeCategory;
    const matchSearch =
      searchQuery === "" ||
      f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.ingredients.some((ing) => ing.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchDietary = !dietaryFilter || f.dietary.includes(dietaryFilter);
    return matchCat && matchSearch && matchDietary;
  });

  // Cart operations
  const addToCart = (id: number, qtyToAdd = 1, size: PortionSize = "copinho") => {
    const flavor = flavors.find((f) => f.id === id);
    if (!flavor) return;

    setCart((prev) => {
      const existing = prev.find((i) => i.flavorId === id && (i.size || "copinho") === size);
      if (existing) {
        return prev.map((i) =>
          i.flavorId === id && (i.size || "copinho") === size
            ? { ...i, qty: i.qty + qtyToAdd }
            : i
        );
      }
      return [...prev, { flavorId: id, qty: qtyToAdd, size }];
    });

    const portionLabel = PORTION_OPTIONS.find((p) => p.id === size)?.name || "Porção";
    toast.success(`${flavor.name} adicionado!`, {
      description: `${qtyToAdd}x ${portionLabel} adicionado ao carrinho.`,
    });
  };

  const updateQty = (id: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (i.flavorId === id ? { ...i, qty: Math.max(0, i.qty + delta) } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const removeFromCart = (id: number) => {
    const flavor = flavors.find((f) => f.id === id);
    setCart((prev) => prev.filter((i) => i.flavorId !== id));
    if (flavor) {
      toast(`${flavor.name} removido do carrinho`);
    }
  };

  const clearCart = () => setCart([]);

  const confirmOrder = (paymentMethod: "pix" | "cartao" | "voucher") => {
    if (cart.length === 0) return;

    const newOrder: Order = {
      id: `MIM-${2850 + orderHistory.length}`,
      date: new Date(),
      items: [...cart],
      total: cartTotal,
      status: "em andamento",
      paymentMethod,
      address: `${profile.street}${profile.complement ? `, ${profile.complement}` : ""}, ${profile.neighborhood}, ${profile.city}`,
    };

    setOrderHistory((prev) => [newOrder, ...prev]);
    setLastOrder(newOrder);
    setCart([]);
    setIsCheckoutOpen(false);
    setIsCartDrawerOpen(false);
    setActiveScreen("tracking");

    toast.success("🎉 Pedido Confirmado com Sucesso!", {
      description: "Rafael (entregador) já está se preparando para a entrega (~15-25 min).",
    });
  };

  const reorder = (orderId: string) => {
    const pastOrder = orderHistory.find((o) => o.id === orderId);
    if (!pastOrder) return;

    setCart(pastOrder.items);
    setIsCartDrawerOpen(true);
    toast.success("Itens adicionados ao carrinho!", {
      description: `Pedido #${orderId} copiado para o seu carrinho atual.`,
    });
  };

  return (
    <AppContext.Provider
      value={{
        flavors,
        cart,
        cartCount,
        cartTotal,
        addToCart,
        updateQty,
        removeFromCart,
        clearCart,
        selectedFlavor,
        setSelectedFlavor,
        isFlavorModalOpen,
        setIsFlavorModalOpen,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        isAddressModalOpen,
        setIsAddressModalOpen,
        activeScreen,
        setActiveScreen,
        isMobileViewport,
        effectiveView,
        profile,
        setProfile,
        orderHistory,
        lastOrder,
        confirmOrder,
        reorder,
        searchQuery,
        setSearchQuery,
        searchHistory,
        addSearchQuery,
        clearSearchHistory,
        removeSearchQuery,
        activeCategory,
        setActiveCategory,
        dietaryFilter,
        setDietaryFilter,
        filteredFlavors,
        isDarkMode,
        toggleDarkMode,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
