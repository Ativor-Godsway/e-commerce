import React from "react";
import { useNavigate } from "react-router-dom";
import { IoIosCloseCircle } from "react-icons/io";

const StripeError = () => {
  const navigate = useNavigate();

  const handleRetry = () => {
    navigate("/checkout"); // send user back to checkout
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white p-10 rounded-xl shadow-lg text-center max-w-md w-full">
        <IoIosCloseCircle className="text-red-600 mx-auto text-6xl mb-5" />
        <h1 className="text-3xl font-bold mb-3">Payment Failed</h1>
        <p className="text-gray-600 mb-6">
          Something went wrong with your payment. Please try again or check your
          payment details.
        </p>
        <div className="flex justify-center gap-4">
          <button
            onClick={handleRetry}
            className="bg-red-600 text-white py-3 px-6 rounded-full hover:bg-red-700 transition"
          >
            Try Again
          </button>
          <button
            onClick={() => navigate("/")}
            className="bg-gray-800 text-white py-3 px-6 rounded-full hover:bg-gray-900 transition"
          >
            Go Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default StripeError;
