import React from "react";
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  return (
    <Link to={`/details/${product._id}`} className="group">
      <div className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-shadow duration-300 overflow-hidden flex flex-col w-[47vw] md:w-[23vw] m-auto">
        {/* Product Image */}
        <div className="relative w-full aspect-square overflow-hidden">
          <img
            src={product.image?.url}
            alt={product.name}
            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
          {/* Optional Quick Add button overlay */}
          <button className="absolute bottom-3 right-3 bg-black text-white px-3 py-1 rounded-lg text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Quick Add
          </button>
        </div>

        {/* Product Info */}
        <div className="p-4 flex flex-col flex-1 gap-2">
          <h3 className="text-lg md:text-xl font-semibold text-gray-900 line-clamp-2">
            {product.name}
          </h3>

          <p className="text-gray-500 text-sm md:text-base line-clamp-3">
            {product.description?.length > 20
              ? product.description.slice(0, 70) + "..."
              : product.description}
          </p>

          <div className="flex justify-between items-center mt-auto">
            <span className="text-black font-bold text-lg md:text-xl italic">
              ${product.price}
            </span>
            {product.sizes && product.sizes !== "" && (
              <p className="text-sm text-gray-500">Sizes: {product.sizes}</p>
            )}
          </div>

          <p className="text-sm text-gray-400 mt-1">{product.category}</p>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
