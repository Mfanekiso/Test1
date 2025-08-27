import React from "react";
import { Link } from "react-router-dom";

const ProductCard = ({product}) => {
    return (
        <div className="bg-white shadow-md rounded-xl p-4 hover:shadow-lg transition duration-300">
            <img
               src={product.image}
               alt={product.title}
               className="h-48 w-full object-contain mb-3"
            />
            <h2 className="text-ig font-semibold truncate">{product.title}</h2>
            <p className="text-green-600 font-bold mt-1">${product.price}</p>
            <Link
              to={`/product/${product.id}`}
              className="mt-3 block text-center bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-x1"
            >
                View Details
            </Link>
        </div>
    )
}

export default ProductCard;