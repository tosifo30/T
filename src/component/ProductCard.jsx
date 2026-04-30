// src/components/ProductCard.jsx

import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white shadow-md rounded-2xl p-4 hover:shadow-xl transition duration-300">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-40 object-cover rounded-lg"
      />

      <h2 className="text-lg font-semibold mt-3">{product.name}</h2>
      <p className="text-gray-500">${product.price}</p>

      <Link to={`/product/${product.id}`}>
        <button className="mt-3 w-full bg-[#007a85] text-white py-2 rounded-lg hover:bg-[#005f66] transition">
          View Details
        </button>
      </Link>
    </div>
  );
};

export default ProductCard;
