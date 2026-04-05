import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

type Product = {
  id: number;
  name: string;
  price: number;
  thumbnail: string;
}

const ProductData = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const res = await fetch ("https://dummyjson.com/products");
        const data = await res.json();
        setProducts(data.products);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <h1 className="text-2xl font-bold">Products Page</h1>

      {loading && <p>Loading...</p>}

      {products.map((item) => (
        <div key={item.id} className="border rounded-xl p-4 shadow-sm hover:shadow-md transition">
          <img src={item.thumbnail} className="w-full aspect-video object-cover rounded-lg mb-4" />
          <h2 className="text-lg font-semibold">{item.name}</h2>
          <p className="text-muted-foreground mb-4">${item.price}</p>
          <Button variant="outline" className="w-full" asChild>
            <Link to={`/products/${item.id}`}>Detail Produk</Link>
          </Button>
        </div>
      ))}
    </div>
  )
}

export default ProductData;