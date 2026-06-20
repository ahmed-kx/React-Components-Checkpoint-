import product from "../data/product";


export default function Image() {
    return (
        <img
            src={product.image}
            alt={product.name}
            className="w-full h-48 object-cover rounded-t-lg"
        />

    )
}
