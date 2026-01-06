import { BsPerson } from "react-icons/bs";
import { IoIosMenu, IoIosSearch } from "react-icons/io";
import { IoBagOutline } from "react-icons/io5";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { useState } from "react";

const Navbar = () => {
  const { totalQuantity } = useSelector((state) => state.cart);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);

  return (
    <>
      <header className="fixed w-full z-50 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center py-4 px-4 md:px-8">
          {/* Left: Menu */}
          <IoIosMenu
            size={28}
            className="text-gray-800 cursor-pointer hover:text-gray-600 transition"
          />

          {/* Center: Brand */}
          <Link to="/">
            <h1 className="text-2xl md:text-4xl font-bold text-gray-900 tracking-wide">
              BRAND
            </h1>
          </Link>

          {/* Right: Icons */}
          <div className="flex items-center gap-6">
            {/* Cart Icon */}
            {/* <div
              className="relative cursor-pointer"
              onClick={() => setIsOrdersOpen(true)}
            >
              <IoBagOutline
                size={30}
                className="text-gray-800 hover:text-gray-600 transition"
              />
              {totalQuantity > 0 && (
                <span className="absolute top-0 right-0 w-5 h-5 flex items-center justify-center text-xs font-semibold text-white bg-black rounded-full">
                  {totalQuantity}
                </span>
              )}
            </div> */}

            <div className="flex gap-4 items-center">
              <Link to={"/cart"}>
                <div className="indicator relative">
                  <IoBagOutline size={30} />
                  <span className="badge badge-sm indicator-item bg-transparent border border-none  text-black absolute  top-[19px] right-[15px]">
                    {totalQuantity}
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Orders Modal */}
      {isOrdersOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-40 z-50 flex items-center justify-center">
          <div className="bg-white rounded-2xl shadow-xl w-11/12 md:w-1/2 p-6 relative">
            <button
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 transition"
              onClick={() => setIsOrdersOpen(false)}
            >
              ✕
            </button>
            <h2 className="text-2xl font-semibold mb-4">Your Orders</h2>
            <p className="text-gray-500">Order details will appear here.</p>
            {/* Later you can map orders from redux or API */}
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
