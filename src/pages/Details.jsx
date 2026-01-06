import { Link, useNavigate, useParams } from "react-router-dom";
import { useGetProductQuery } from "../redux/productsApi";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/CartSlice";
import toast from "react-hot-toast";

const Details = () => {
  const [size, setSize] = useState(null);
  const [sizeError, setSizeError] = useState(false);
  const { id } = useParams();
  const { data: product } = useGetProductQuery(id) || {};
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const sizes = product?.sizes
    ? product.sizes.split("/").map((s) => s.trim())
    : [];

  const handleAddToCart = () => {
    if (sizes.length && !size) {
      return setSizeError(true);
    }
    setSizeError(false);
    const item = { ...product, size };
    dispatch(addToCart(item));
    toast.success("Added to cart");
  };

  const handleBuyNow = () => {
    if (sizes.length && !size) {
      return setSizeError(true);
    }
    setSizeError(false);
    const item = { ...product, size };
    dispatch(addToCart(item));
    toast.success("Added to cart");
    navigate("/cart");
  };

  if (!product) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col md:flex-row gap-8">
      {/* Product Image */}
      <div className="md:w-[60vw] border w-full flex justify-center">
        <img
          src={product?.image?.url}
          alt={product.name}
          className="w-full  aspect-square object-contain border rounded-2xl shadow-lg"
        />
      </div>

      {/* Product Details */}
      <div className="md:w-1/2 w-full flex flex-col gap-6">
        {/* Category */}
        <p className="text-gray-500 uppercase tracking-wide">
          {product.category}
        </p>

        {/* Name & Price */}
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
          {product.name}
        </h1>
        <p className="text-2xl md:text-3xl font-semibold text-gray-800 italic">
          ${product.price.toFixed(2)}
        </p>

        {/* Size Selection */}
        {sizes.length > 0 && (
          <div className="mt-4">
            {sizeError && (
              <p className="text-red-500 mb-2">Select your preferred size</p>
            )}
            <h3 className="text-lg font-medium mb-2">Select Size:</h3>
            <div className="flex flex-wrap gap-3">
              {sizes.map((sizeOption) => (
                <button
                  key={sizeOption}
                  onClick={() => setSize(sizeOption)}
                  className={`px-4 py-2 border rounded-lg font-medium transition 
                    ${
                      size === sizeOption
                        ? "border-black bg-gray-100"
                        : "border-gray-300 hover:bg-gray-50"
                    }`}
                >
                  {sizeOption}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Pickup & Delivery */}
        <div className="text-gray-500 mt-6">
          <p>
            Pickup:{" "}
            <a
              href={
                product.pickupLocation === "East Legon Outlet"
                  ? "https://maps.app.goo.gl/WVGcFetSUwTX6WZ79"
                  : "https://maps.app.goo.gl/iZ8fLa1JEHTYGmxF7"
              }
              target="_blank"
              className="text-black hover:underline"
            >
              {product.pickupLocation}
            </a>
          </p>
          <p>Delivery: Worldwide</p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-4 mt-6">
          <button
            onClick={handleAddToCart}
            className="w-full py-3 bg-black text-white rounded-full text-lg font-semibold hover:bg-gray-900 shadow-md transition"
          >
            Add to Cart
          </button>
          <button
            onClick={handleBuyNow}
            className="w-full py-3 border border-gray-400 rounded-full text-lg font-semibold hover:shadow-md transition hover:border-black"
          >
            Buy Now
          </button>
        </div>

        {/* Description */}
        {product.description && (
          <div className="mt-6 text-gray-600">
            <h3 className="font-medium text-lg mb-2">Product Details:</h3>
            <p className="leading-relaxed">{product.description}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Details;
