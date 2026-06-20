import product from "../data/product";



export default function Name() {

    return (
        <div>
            <p className="text-xl font-bold text-gray-800">{product.name}</p>
        </div>
    )
}
