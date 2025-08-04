import React from "react";
import { Link } from "react-router-dom";


function Header() {
  return (
    <>
    <div className=" hidden md:flex  bg-black text-white text-sm justify-between px-6 py-2">
        <div>(+84) 0123 456 789</div>
        <div className="hidden sm:block">Get Free delivery from $2000</div>
        <div className="space-x-4">
          <Link to="#" className="hover:underline">My Account</Link>
          <Link to="#" className="hover:underline">Wishlist</Link>
          <span>English</span>
          <span>$USD</span>
        </div>
      </div>
    </>
  );
}

export default Header;
