import product from "../data/product";

export default function Description() {

    return (
        <div>
            <p className="text-sm text-gray-500">{product.description}</p>
        </div>
    )
}
