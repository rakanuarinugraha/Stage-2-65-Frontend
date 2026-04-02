import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button"; // Pastikan alias @ sudah jalan

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between p-4 border-b bg-white shadow-sm">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-primary rounded-lg"></div>
        <h1 className="text-xl font-bold tracking-tighter">E-STORE</h1>
      </div>
      
      <div className="flex gap-4">
        <Button variant="ghost" asChild>
          <Link to="/">Home</Link>
        </Button>
        <Button variant="ghost" asChild>
          <Link to="/products">Products</Link>
        </Button>
        <Button variant="default" asChild>
          <Link to="/cart">Cart</Link>
        </Button>
      </div>
    </nav>
  );
}