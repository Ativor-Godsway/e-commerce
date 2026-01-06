import React from "react";
import { useNavigate } from "react-router-dom";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import { clearCart } from "../redux/CartSlice";

const StripeSuccessPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { cartItems, totalPrice } = useSelector((state) => state.cart);

  const handleGoHome = () => {
    dispatch(clearCart());
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white p-10 rounded-xl shadow-lg text-center max-w-md w-full">
        <IoIosCheckmarkCircle className="text-green-600 mx-auto text-6xl mb-5" />
        <h1 className="text-3xl font-bold mb-3">Payment Successful!</h1>
        <p className="text-gray-600 mb-6">
          Thank you for your purchase. Your payment has been processed
          successfully.
        </p>
        <button
          onClick={handleGoHome}
          className="bg-black text-white py-3 px-6 rounded-full hover:bg-gray-800 transition"
        >
          Go Back Home
        </button>
      </div>
    </div>
  );
};

export default StripeSuccessPage;
