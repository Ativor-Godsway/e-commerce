import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useAddOrderMutation } from "../redux/OrderApi";
import toast from "react-hot-toast";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { clearCart } from "../redux/CartSlice";
import { useState } from "react";
import PaystackPop from "@paystack/inline-js";
import { loadStripe } from "@stripe/stripe-js";

const Checkout = () => {
  const { cartItems, totalPrice } = useSelector((state) => state.cart);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [addOrder] = useAddOrderMutation();

  const [deliveryMethod, setDeliveryMethod] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handleModalClose = () => {
    dispatch(clearCart());
    navigate("/");
  };

  /* ================= PAYSTACK ================= */
  const payWithPaystack = (data) => {
    const paystack = new PaystackPop();
    paystack.newTransaction({
      key: import.meta.env.VITE_PAYSTACK_PUBLIC_KEY,
      amount: Math.round(totalPrice * 100),
      email: data.email,

      onSuccess: async (transaction) => {
        try {
          await addOrder({
            ...data,
            products: cartItems,
            totalPrice,
            status: "paid",
            paymentMethod: "paystack",
            reference: transaction.reference,
          }).unwrap();

          document.getElementById("my_modal_2").showModal();
        } catch {
          toast.error("Order failed");
        }
      },

      onCancel: () => toast.error("Payment cancelled"),
    });
  };

  /* ================= STRIPE ================= */
  const payWithStripe = async (data) => {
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

      const result = await res.json();
      window.location.href = result.url;
    } catch {
      toast.error("Stripe payment failed");
    }
  };

  /* ================= SUBMIT ================= */
  const onSubmit = (data) => {
    if (!deliveryMethod) return toast.error("Select delivery method");
    if (!paymentMethod) return toast.error("Select payment method");

    paymentMethod === "stripe" ? payWithStripe(data) : payWithPaystack(data);
  };

  return (
    <div className="flex flex-col md:flex-row justify-center gap-7 p-3">
      {/* ================= FORM ================= */}
      <div className="w-full md:w-[50vw]">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Name */}
          <input
            {...register("name", { required: true })}
            placeholder="Full Name"
            className="input input-bordered w-full"
          />

          {/* Email */}
          <input
            {...register("email", { required: true })}
            placeholder="Email"
            className="input input-bordered w-full"
          />

          {/* Contact */}
          <input
            {...register("contact", { required: true })}
            placeholder="Phone Number"
            className="input input-bordered w-full"
          />

          {/* Delivery */}
          <select
            className="select w-full"
            onChange={(e) => setDeliveryMethod(e.target.value)}
          >
            <option value="">Delivery Method</option>
            <option value="pick-up">Pick Up</option>
            <option value="delivery">Delivery</option>
          </select>

          {/* ================= PAYMENT METHOD ================= */}
          <div className="grid grid-cols-2 gap-4 mt-5">
            <button
              type="button"
              onClick={() => setPaymentMethod("stripe")}
              className={`border rounded-lg p-3 flex justify-center ${
                paymentMethod === "stripe" && "border-black"
              }`}
            >
              <img
                src="https://stripe.com/img/v3/home/twitter.png"
                alt="Stripe"
                className="h-8"
              />
            </button>

            <button
              type="button"
              onClick={() => setPaymentMethod("paystack")}
              className={`border rounded-lg p-3 flex justify-center ${
                paymentMethod === "paystack" && "border-black"
              }`}
            >
              <img
                src="https://assets.paystack.com/assets/img/logos/paystack-logo.svg"
                alt="Paystack"
                className="h-8"
              />
            </button>
          </div>

          {/* SUBMIT */}
          <button className="btn bg-black text-white w-full mt-5">
            Pay ${totalPrice.toFixed(2)}
          </button>
        </form>

        {/* ================= SUCCESS MODAL ================= */}
        <dialog id="my_modal_2" className="modal">
          <div className="modal-box">
            <h3 className="font-bold text-xl flex items-center gap-2">
              <IoIosCheckmarkCircle className="text-green-600 size-8" />
              Order Successful
            </h3>
            <p>Your order has been placed successfully.</p>
          </div>
          <form method="dialog" className="modal-backdrop">
            <button onClick={handleModalClose}>Close</button>
          </form>
        </dialog>
      </div>

      {/* ================= SUMMARY ================= */}
      <div className="border rounded-xl p-4 w-full md:w-[30vw]">
        <h2 className="text-2xl mb-4">Summary</h2>
        <p className="flex justify-between">
          <span>Total</span>
          <span>${totalPrice.toFixed(2)}</span>
        </p>
      </div>
    </div>
  );
};

export default Checkout;
