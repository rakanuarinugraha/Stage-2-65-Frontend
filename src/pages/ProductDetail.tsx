import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
};

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchDetail = async () => {
      setLoading(true);
      try {
        const res = await fetch(`https://dummyjson.com/products/${id}`);
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [id]);

  return (
    <div className="p-10">
      {loading && <p>Loading...</p>}

      {product && (
        <div className="max-w-xl mx-auto">
          <img src={product.thumbnail} className="w-full rounded-xl mb-4" />
          <h1 className="text-2xl font-bold">{product.title}</h1>
          <p className="text-muted-foreground mb-2">{product.description}</p>
          <p className="text-lg font-semibold">${product.price}</p>
        </div>
      )}
    </div>
  );
}