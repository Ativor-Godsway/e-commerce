import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useAddOrderMutation } from "../redux/OrderApi";
import toast from "react-hot-toast";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { clearCart } from "../redux/CartSlice";
import { useState } from "react";
import PaystackPop from "@paystack/inline-js";

const Checkout = () => {
  const { cartItems, totalPrice } = useSelector((state) => state.cart);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [addOrder] = useAddOrderMutation();
  const [deliveryMethod, setDeliveryMethod] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [paymentError, setPaymentError] = useState(false);
  const [isPaying, setIsPaying] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handleModalClose = () => {
    navigate("/");
    dispatch(clearCart());
  };

  /* ================= STRIPE ================= */
  const payWithStripe = async (data) => {
    setIsPaying(true);

    try {
      const res = await fetch(
        `${
          import.meta.env.VITE_BACKEND_URL
        }/api/stripe/create-checkout-session`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            customer: data,
            items: cartItems,
            totalPrice,
          }),
        }
      );

      console.log("Stripe fetch status:", res.status, res.statusText);

      const result = await res.json();
      console.log("Stripe result:", result);

      if (!result.url) {
        toast.error("Stripe checkout URL missing");
        return;
      }

      window.location.href = result.url;
    } catch (err) {
      setIsPaying(false);
      console.error("Stripe fetch error:", err);
      toast.error("Stripe payment failed");
    }
  };

  /* ================= PAYSTACK ================= */
  const payWithPaystack = async (data) => {
    setIsPaying(true);

    // 1️⃣ Dynamically load Paystack script if not already loaded
    if (!window.PaystackPop) {
      await new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = "https://js.paystack.co/v1/inline.js";
        script.onload = resolve;
        script.onerror = reject;
        document.body.appendChild(script);
      }).catch(() => {
        toast.error("Failed to load Paystack. Try again.");
        return;
      });
    }

    // 2️⃣ Setup Paystack payment
    const handler = window.PaystackPop.setup({
      key: import.meta.env.VITE_PAYSTACK_PUBLIC_KEY,
      email: data.email,
      amount: Math.round(Number(totalPrice) * 100), // kobo
      currency: "GHS", // optional: default is NGN

      metadata: {
        name: data.name,
        contact: data.contact,
        userData: data,
        cartItems: cartItems.map((item) => ({
          product: item._id,
          size: item.size,
          quantity: item.quantity,
          price: item.price,
          image: item.image?.url,
        })),
        totalPrice: Number(totalPrice.toFixed(2)),
      },

      callback: function (response) {
        toast.success("Payment successful!");

        // Save reference for UI or receipt page (optional)
        localStorage.setItem("paystack_ref", response.reference);

        // UI only – backend webhook handles order creation
        document.getElementById("my_modal_2")?.showModal();
      },

      onClose: function () {
        toast.warning("Payment cancelled ❌");
        setIsPaying(false);
      },
    });

    // 3️⃣ Open the Paystack payment popup
    handler.openIframe();
  };

  /* ================= SUBMIT ================= */
  const onSubmit = (data) => {
    if (!paymentMethod) {
      setPaymentError(true);
      return;
    }
    setPaymentError(false);

    paymentMethod === "stripe" ? payWithStripe(data) : payWithPaystack(data);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row gap-10">
        {/* Checkout Form */}
        <div className="flex-1 bg-white p-6 rounded-2xl shadow-lg">
          <h1 className="text-3xl font-bold mb-6">Checkout</h1>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Name */}
            <div>
              <label className="block mb-1 font-medium text-gray-700">
                Name
              </label>
              <input
                type="text"
                {...register("name", { required: "Name is required" })}
                placeholder="Enter your name"
                className="input input-bordered w-full rounded-lg border-gray-300"
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block mb-1 font-medium text-gray-700">
                Email
              </label>
              <input
                type="email"
                {...register("email", { required: "Email is required" })}
                placeholder="Enter your email"
                className="input input-bordered w-full rounded-lg border-gray-300"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Contact */}
            <div>
              <label className="block mb-1 font-medium text-gray-700">
                Contact
              </label>
              <input
                type="tel"
                {...register("contact", { required: "Contact is required" })}
                placeholder="Phone number"
                className="input input-bordered w-full rounded-lg border-gray-300"
              />
              {errors.contact && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.contact.message}
                </p>
              )}
            </div>

            {/* Delivery Method */}
            <div>
              <label className="block mb-1 font-medium text-gray-700">
                Delivery Method
              </label>
              <select
                {...register("deliveryMethod", {
                  required: "Select delivery method",
                })}
                className="select w-full rounded-lg border-gray-300"
                onChange={(e) => setDeliveryMethod(e.target.value)}
              >
                <option value="">-- Select Delivery Method --</option>
                <option value="pick-up">Pick Up</option>
                <option value="delivery">Delivery</option>
              </select>
              {errors.deliveryMethod && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.deliveryMethod.message}
                </p>
              )}
            </div>

            {/* Delivery Info */}
            {deliveryMethod === "delivery" && (
              <fieldset className="border p-4 rounded-lg space-y-4">
                <legend className="font-medium text-gray-700">
                  Delivery Info
                </legend>

                <div>
                  <label className="block mb-1 font-medium text-gray-700">
                    City
                  </label>
                  <input
                    type="text"
                    {...register("location", {
                      required: "Location is required",
                    })}
                    placeholder="Your Delivery Location"
                    className="input input-bordered w-full rounded-lg border-gray-300"
                  />
                  {errors.location && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.location.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block mb-1 font-medium text-gray-700">
                    Country
                  </label>
                  <input
                    type="text"
                    defaultValue={"Ghana"}
                    {...register("country", {
                      required: "Country is required",
                    })}
                    placeholder="Your country"
                    className="input input-bordered w-full rounded-lg border-gray-300"
                  />
                  {errors.country && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.country.message}
                    </p>
                  )}
                </div>

                <p className="text-gray-500 text-sm mt-2">
                  NOTE: Delivery charges will be calculated before shipping.
                </p>
              </fieldset>
            )}

            {deliveryMethod === "pick-up" && (
              <p className="text-gray-600 mt-2">
                Kindly pick up your order from our Legon branch.
              </p>
            )}

            {/* Payment Method */}
            <div className="mt-4">
              <label className="block mb-2 font-medium text-gray-700">
                Payment Method
              </label>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("stripe")}
                  className={`border rounded-lg p-3 flex justify-center items-center w-1/2 transition ${
                    paymentMethod === "stripe"
                      ? "border-black"
                      : "border-gray-300"
                  }`}
                >
                  <img src="stripe.svg" alt="Stripe" className="h-8 " />
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod("paystack")}
                  className={`border rounded-lg p-3 flex justify-center items-center w-1/2 transition ${
                    paymentMethod === "paystack"
                      ? "border-black"
                      : "border-gray-300"
                  }`}
                >
                  <img src="/paystack.svg" alt="Paystack" className="h-8 " />
                </button>
              </div>
              {paymentError && (
                <p className="text-red-500 text-sm mt-2">
                  Please select a payment method
                </p>
              )}
            </div>

            {/* Submit */}
            <button
              disabled={isPaying}
              type="submit"
              className={`w-full py-3 rounded-full text-white font-semibold transition ${
                isPaying
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-black hover:bg-gray-900"
              }`}
            >
              {isPaying
                ? "Processing payment..."
                : `Pay $${totalPrice.toFixed(2)}`}
            </button>
          </form>
        </div>

        {/* Summary Section */}
        <div className="md:w-1/3 bg-white p-6 rounded-2xl shadow-lg flex flex-col gap-5 sticky top-20 h-fit">
          <h2 className="text-2xl font-semibold">Order Summary</h2>
          <p className="flex justify-between text-gray-700">
            <span>Subtotal</span>
            <span>${totalPrice.toFixed(2)}</span>
          </p>
          <p className="flex justify-between text-green-600 font-medium">
            <span>Estimated Delivery</span>
            <span>FREE</span>
          </p>
          <hr className="border-gray-300" />
          <p className="flex justify-between text-xl font-semibold">
            <span>Total</span>
            <span className="italic">${totalPrice.toFixed(2)}</span>
          </p>

          <div className="max-h-[50vh] overflow-auto">
            <h3 className="text-xl font-semibold mt-4">Orders</h3>
            {cartItems.map((product) => (
              <div key={product._id} className="flex gap-3 my-3">
                <img
                  src={product.image?.url}
                  alt={product.name}
                  className="w-[30%] aspect-square object-cover rounded"
                />
                <div className="flex flex-col justify-between">
                  <p className="text-gray-600">Size: {product.size}</p>
                  <p className="text-gray-600">Quantity: {product.quantity}</p>
                  <p className="italic font-semibold">
                    ${(product.price * product.quantity).toFixed(2)}
                  </p>
                  <div className="text-gray-500 mt-2">
                    <p>
                      Pick-up:{" "}
                      <a
                        href={
                          product.pickupLocation === "East Legon Outlet"
                            ? "https://maps.app.goo.gl/WVGcFetSUwTX6WZ79"
                            : "https://maps.app.goo.gl/iZ8fLa1JEHTYGmxF7"
                        }
                        target="_blank"
                        className="hover:underline text-gray-700"
                      >
                        {product.pickupLocation}
                      </a>
                    </p>
                    <p>Delivery: Worldwide</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Open the modal using document.getElementById('ID').showModal() method */}
        <dialog id="my_modal_2" className="modal">
          <div className="modal-box">
            <h3 className="font-bold text-2xl font-serif flex gap-3 items-center ">
              <IoIosCheckmarkCircle className="text-green-600 size-10" /> Order
              Succesful!
            </h3>
            <p className="py-4">
              Your order has been placed successfully! Our sales representative
              will contact you as soon as your order is ready for delivery or
              you can drop buy anytime to pick it up.
            </p>
          </div>
          <form method="dialog" className="modal-backdrop">
            <button onClick={handleModalClose}>close</button>
          </form>
        </dialog>
      </div>
    </div>
  );
};

export default Checkout;
