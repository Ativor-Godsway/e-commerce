const Footer = () => {
  return (
    <footer className="bg-gray-50 w-full px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-4 border-t border-gray-200">
      {/* Left: Branding / Newsletter */}
      <div className="flex flex-col gap-4 max-w-md w-full">
        <h2 className="text-2xl font-semibold text-gray-900">
          Never miss a thing
        </h2>
        <p className="text-gray-500">
          Subscribe to our newsletter for the latest updates and exclusive
          offers.
        </p>

        {/* Newsletter Input */}
        <div className="flex w-full max-w-sm">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-l-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-black"
          />
          <button className="bg-black text-white px-6 py-2 rounded-r-xl font-medium hover:bg-gray-800 transition-colors">
            Subscribe
          </button>
        </div>
      </div>

      {/* Right: Legal / Copyright */}
      <div className="text-gray-400 text-sm text-center md:text-right">
        <p>© 2024 World of Vintages. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
