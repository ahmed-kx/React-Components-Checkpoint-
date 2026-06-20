import product from "../data/product";


export default function Price() {
    return (
        <div>
            <p className="text-lg font-semibold text-green-600">${product.price}</p>
        </div>
    )
}
