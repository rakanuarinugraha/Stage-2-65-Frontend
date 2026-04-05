import { createContext, useContext, useState } from "react";

type CartItem = {
    id: number;
    name: string;
    price: number;
    thumbnail: string;
    quantity: number;
};

type CartContextType = {
    cart: CartItem[];
    loading: boolean;
    addToCart: (item: Omit<CartItem, "quantity">) => void;
    updateQuantity: (id: number, quantity: number) => void;
    removeItem: (id: number) => void;
};

const CartContext = createContext<CartContextType | null>(null);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
    const [cart, setCart] = useState<CartItem[]>([]);
    const [loading, setLoading] = useState(false);

    const simulateAPI = (callback: () => void) => {
        setLoading(true);
        setTimeout(() => {
            callback();
            setLoading(false);
        }, 500);
    };

    const addToCart = (item: Omit<CartItem, "quantity">) => {
        // Optimistic update: langsung update UI dulu
        setCart(prev => {
            const existing = prev.find(c => c.id === item.id);
            if (existing) {
                return prev.map(c => c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c);
            }
            return [...prev, { ...item, quantity: 1 }];
        });
        // Simulasi API call
        simulateAPI(() => {});
    };

    const updateQuantity = (id: number, quantity: number) => {
        if (quantity < 1) return;
        // Optimistic update
        setCart(prev =>
            prev.map(c => c.id === id ? { ...c, quantity } : c)
        );
        simulateAPI(() => {});
    };

    const removeItem = (id: number) => {
        // Optimistic update
        setCart(prev => prev.filter(c => c.id !== id));
        simulateAPI(() => {});
    };

    return (
        <CartContext.Provider value={{ cart, loading, addToCart, updateQuantity, removeItem }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) throw new Error("useCart harus dipakai di dalam CartProvider");
    return context;
};