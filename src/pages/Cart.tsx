import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useCart } from "../contexts/Cart";

export default function Cart() {
    const { cart, loading, updateQuantity, removeItem } = useCart();

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    if (cart.length === 0) {
        return (
            <div className="container mx-auto p-20 text-center">
                <div className="bg-slate-50 border-2 border-dashed rounded-2xl p-12">
                    <h2 className="text-2xl font-bold mb-2">Keranjang Kosong</h2>
                    <p className="text-muted-foreground mb-8">Anda belum menambahkan barang apapun ke keranjang.</p>
                    <Button asChild>
                        <Link to="/products">Mulai Belanja</Link>
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto p-8">
            <h1 className="text-2xl font-bold mb-6">🛒 Keranjang Belanja</h1>
            {loading && <p className="text-muted-foreground mb-4">Memproses...</p>}
            {cart.map(item => (
                <div key={item.id} className="flex items-center gap-4 border rounded-xl p-4 mb-4">
                    <img src={item.thumbnail} className="w-20 h-20 object-cover rounded-lg" />
                    <div className="flex-1">
                        <h2 className="font-semibold">{item.name}</h2>
                        <p className="text-muted-foreground">${item.price}</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button size="sm" variant="outline" onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</Button>
                        <span className="w-6 text-center">{item.quantity}</span>
                        <Button size="sm" variant="outline" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</Button>
                    </div>
                    <Button size="sm" variant="destructive" onClick={() => removeItem(item.id)}>Hapus</Button>
                </div>
            ))}
            <div className="text-right font-bold text-xl mt-4">
                Total: ${total.toFixed(2)}
            </div>
        </div>
    );
}