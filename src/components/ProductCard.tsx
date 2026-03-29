import { useState } from 'react'

type ProductCardProps = {
    name: string;
    price: number;
    image: string;
    onAddToCart: (added: boolean) => void;
}

const ProductCard = ({ name, price, image, onAddToCart }: ProductCardProps) => {
    const [added, setAdded] = useState(false)

    const handleToggle = () => {
        setAdded(prev => !prev)
        onAddToCart(!added)
    }

    return (
        <div className="productCard">
            {image && <img src={image} alt={name} />}
            <h3>{name}</h3>
            <p>Rp {price.toLocaleString()}</p>
            <button
                onClick={handleToggle}
                style={{ backgroundColor: added ? "green" : "blue", color: "white" }}
            >
                {added ? "Added" : "Add to Cart"}
            </button>
        </div>
    )
}

export default ProductCard;