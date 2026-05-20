import React from "react";
import { useLocation } from "react-router";

function Product() {
  const { state } = useLocation();

  const product = state?.product;

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white px-6 md:px-16 py-14">
      
      {/* Main Container */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        
        {/* Product Image */}
        <div className="relative group">
          <div className="absolute inset-0 bg-orange-500 blur-3xl opacity-20 rounded-full"></div>

          <div className="relative bg-white rounded-[40px] p-10 shadow-2xl overflow-hidden">
            <img
              src={product?.image}
              alt={product?.title}
              className="w-full h-[500px] object-contain group-hover:scale-110 transition-all duration-500"
            />
          </div>
        </div>

        {/* Product Details */}
        <div>
          
          {/* Category */}
          <p className="uppercase tracking-[5px] text-orange-500 font-semibold mb-4">
            {product?.category}
          </p>

          {/* Title */}
          <h1 className="text-4xl md:text-6xl font-black leading-tight">
            {product?.title}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-3 mt-6">
            <div className="flex text-yellow-400 text-2xl">
              ⭐ ⭐ ⭐ ⭐ ⭐
            </div>

            <p className="text-gray-400">
              Premium Customer Rating
            </p>
          </div>

          {/* Description */}
          <p className="text-gray-300 text-lg leading-relaxed mt-8">
            {product?.description}
          </p>

          {/* Price */}
          <div className="mt-10 flex items-center gap-6">
            <h2 className="text-5xl font-black text-orange-500">
              ${product?.price}
            </h2>

            <span className="bg-green-500/20 text-green-400 px-4 py-2 rounded-full text-sm font-semibold border border-green-500/30">
              In Stock
            </span>
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap gap-5 mt-12">
            <button className="bg-orange-500 hover:bg-orange-600 transition-all duration-300 px-10 py-4 rounded-2xl font-bold text-lg hover:scale-105 shadow-lg">
              Buy Now
            </button>

            <button className="border border-gray-600 hover:border-orange-500 hover:text-orange-400 transition-all duration-300 px-10 py-4 rounded-2xl font-bold text-lg">
              Add to Cart
            </button>
          </div>

          {/* Extra Info */}
          <div className="grid grid-cols-2 gap-5 mt-14">
            
            <div className="bg-white/5 border border-white/10 p-6 rounded-3xl">
              <h3 className="text-xl font-bold mb-2">
                Free Delivery
              </h3>

              <p className="text-gray-400">
                Fast and secure shipping available.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 rounded-3xl">
              <h3 className="text-xl font-bold mb-2">
                Secure Payment
              </h3>

              <p className="text-gray-400">
                100% protected payment system.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Product;