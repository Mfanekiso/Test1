import React, {useEffect, useState} from "react";
import {useParamas, Link, useParams} from "react-router-dom";
import axios from "axios";

const ProductDetail = () => {
    const {id} = useParams();
    const [product, setProduct] = useState(null);

    useEffect(() => {
        axios
          .get(`https://fakestoreapi.com/products/products/${id}`)
          .then((res) => setProduct(res.data))
          .catch((err) => console.error(err));
    }, [id]);

    if (!product) return <p className="text-center">Loading...</p>;

    return (
        <div className="bg-white shadow-md rounded-x1 p-6">
            <img
               src={product.image}
               alt={product.title}
               className="h-64 mx-auto object-contain"
            />
            <h2 className="text-2x1 font-bold mt-4">{product.title}</h2>
            <p className="mt-2 text-gray-600">{product.description}</p>
            <p className="text-green-600 font-bold text-lg mt-3">${product.price}</p>
            <Link
              to="/"
              className="inline-block mt-5 bg-gray-700 hover:bg-gray-800 text-white py-2 px-4 rounded-x1"
            >
                Bck to Products
            </Link>
        </div>
    );
};

export default ProductDetail;