import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function Cart() {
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