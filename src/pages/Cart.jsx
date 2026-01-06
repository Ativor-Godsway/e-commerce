import React from "react";
import { useDispatch, useSelector } from "react-redux";
import CartItem from "../components/CartItem";
import { useNavigate } from "react-router-dom";
import { clearCart } from "../redux/CartSlice";

const Cart = () => {
  const { cartItems, totalPrice } = useSelector((state) => state.cart);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row gap-10">
        {/* Cart Items */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              Your Cart
            </h1>
            {cartItems.length > 0 && (
              <button
                className="text-red-600 font-medium hover:underline"
                onClick={() => dispatch(clearCart())}
              >
                Clear Cart
              </button>
            )}
          </div>

          {cartItems.length === 0 ? (
            <p className="text-gray-500 mt-10 text-center">
              Your cart is empty
            </p>
          ) : (
            <div className="flex flex-col gap-5">
              {cartItems.map((product) => (
                <CartItem key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>

        {/* Summary */}
        <div className="md:w-1/3 bg-white p-6 rounded-2xl shadow-lg flex flex-col gap-6 sticky top-20 h-fit">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">
            Order Summary
          </h2>

          <div className="flex justify-between text-gray-700">
            <span>Subtotal</span>
            <span>${totalPrice?.toFixed(2)}</span>
          </div>

          <div className="flex justify-between text-green-600 font-medium">
            <span>Estimated Delivery</span>
            <span>FREE</span>
          </div>

          <hr className="border-gray-300" />

          <div className="flex justify-between items-center text-2xl md:text-3xl font-semibold text-gray-900">
            <span>Total</span>
            <span className="italic">${totalPrice?.toFixed(2)}</span>
          </div>

          <button
            className={`w-full py-3 mt-4 rounded-full text-lg font-semibold transition ${
              cartItems.length === 0
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-black text-white hover:bg-gray-900 hover:shadow-lg"
            }`}
            disabled={cartItems.length === 0}
            onClick={() => navigate("/checkout")}
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
