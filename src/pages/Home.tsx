import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center">
      <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-4">
        Belanja Gadget <span className="text-blue-600">Terbaru</span> di Sini
      </h1>
      <p className="text-muted-foreground text-lg mb-8 max-w-[600px]">
        Koleksi terbaik untuk kebutuhan setup gaming dan produktivitas kamu dengan harga bersahabat.
      </p>
      <div className="flex gap-4">
        <Button size="lg" asChild>
          <Link to="/products">Lihat Produk</Link>
        </Button>
        <Button size="lg" variant="outline">
          Pelajari Lebih Lanjut
        </Button>
      </div>
    </div>
  );
}

export default Home;