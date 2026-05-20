import React from "react";
import { NavLink } from "react-router";

function Header() {
  return (
    <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-lg border-b border-white/10 shadow-lg">
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex justify-between items-center">
        
        {/* Logo Section */}
        <div className="flex items-center gap-4 cursor-pointer group">
          <img
            src="https://tse4.mm.bing.net/th/id/OIP.IhBxoU0vKr2Cu4gtDbOqIgHaFU?rs=1&pid=ImgDetMain&o=7&rm=3"
            alt="logo"
            className="w-14 h-14 rounded-full object-cover border-2 border-orange-500 group-hover:scale-110 transition-all duration-300"
          />

          <div>
            <h1 className="text-2xl md:text-3xl font-black text-white">
              Shop<span className="text-orange-500">Verse</span>
            </h1>

            <p className="text-gray-400 text-sm tracking-wider">
              Premium Store
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav>
          <ul className="flex gap-3 md:gap-6 items-center">
            
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `px-5 py-2 rounded-xl font-semibold transition-all duration-300 ${
                    isActive
                      ? "bg-orange-500 text-white shadow-lg"
                      : "text-gray-300 hover:bg-white/10 hover:text-orange-400"
                  }`
                }
              >
                Home
              </NavLink>
            </li>

            <li>
              <NavLink
                to="products"
                className={({ isActive }) =>
                  `px-5 py-2 rounded-xl font-semibold transition-all duration-300 ${
                    isActive
                      ? "bg-orange-500 text-white shadow-lg"
                      : "text-gray-300 hover:bg-white/10 hover:text-orange-400"
                  }`
                }
              >
                Products
              </NavLink>
            </li>

            <li>
              <NavLink
                to="contact"
                className={({ isActive }) =>
                  `px-5 py-2 rounded-xl font-semibold transition-all duration-300 ${
                    isActive
                      ? "bg-orange-500 text-white shadow-lg"
                      : "text-gray-300 hover:bg-white/10 hover:text-orange-400"
                  }`
                }
              >
                Contact
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;