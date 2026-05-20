import React from "react";

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white overflow-hidden">
      
      {/* Hero Section */}
      <section className="px-6 md:px-16 py-20 flex flex-col md:flex-row items-center justify-between gap-14">
        
        {/* Left Content */}
        <div className="max-w-2xl">
          <p className="text-orange-400 font-semibold tracking-widest uppercase mb-4">
            Modern Shopping Experience
          </p>

          <h1 className="text-5xl md:text-7xl font-black leading-tight">
            Discover <span className="text-orange-500">Premium</span> Products
          </h1>

          <p className="text-gray-300 text-lg mt-6 leading-relaxed">
            Explore trending fashion, electronics, accessories and more with a
            smooth and modern shopping experience powered by FakeStore API.
          </p>

          <div className="flex gap-5 mt-8 flex-wrap">
            <button className="bg-orange-500 hover:bg-orange-600 transition-all duration-300 px-7 py-3 rounded-xl font-semibold shadow-lg hover:scale-105">
              Explore Products
            </button>

            <button className="border border-gray-600 hover:border-orange-500 hover:text-orange-400 transition-all duration-300 px-7 py-3 rounded-xl font-semibold">
              Learn More
            </button>
          </div>
        </div>

        {/* Right Hero Card */}
        <div className="relative">
          <div className="absolute inset-0 bg-orange-500 blur-3xl opacity-20 rounded-full"></div>

          <div className="relative bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl p-8 w-[320px] shadow-2xl hover:scale-105 transition-all duration-500">
            <img
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop"
              alt="product"
              className="w-full h-64 object-cover rounded-2xl"
            />

            <h2 className="text-2xl font-bold mt-5">
              Smart Lifestyle Products
            </h2>

            <p className="text-gray-300 mt-3">
              Stylish collections with modern UI experience.
            </p>

            <button className="w-full mt-6 bg-orange-500 hover:bg-orange-600 transition-all duration-300 py-3 rounded-xl font-semibold">
              Shop Now
            </button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 md:px-16 py-16">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold">
            Why Choose <span className="text-orange-500">Us</span>
          </h2>

          <p className="text-gray-400 mt-4">
            Simple, fast and modern shopping platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:border-orange-500 transition-all duration-300 hover:-translate-y-2">
            <div className="text-5xl mb-5">⚡</div>
            <h3 className="text-2xl font-bold mb-3">Fast Experience</h3>
            <p className="text-gray-400">
              Lightning fast product browsing with smooth UI and responsive
              design.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:border-orange-500 transition-all duration-300 hover:-translate-y-2">
            <div className="text-5xl mb-5">🛍️</div>
            <h3 className="text-2xl font-bold mb-3">Trending Products</h3>
            <p className="text-gray-400">
              Explore top-rated fashion, gadgets and accessories instantly.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:border-orange-500 transition-all duration-300 hover:-translate-y-2">
            <div className="text-5xl mb-5">🔒</div>
            <h3 className="text-2xl font-bold mb-3">Secure Platform</h3>
            <p className="text-gray-400">
              Built with modern technologies for secure and reliable usage.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 md:px-16 py-20">
        <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-[40px] p-12 text-center shadow-2xl">
          
          <h2 className="text-4xl md:text-5xl font-black">
            Start Exploring Today
          </h2>

          <p className="mt-5 text-lg text-white/90 max-w-2xl mx-auto">
            Browse products, discover trends and enjoy a stunning modern UI
            experience with your React product application.
          </p>

          <button className="mt-8 bg-black hover:bg-gray-900 transition-all duration-300 px-8 py-4 rounded-2xl text-lg font-bold hover:scale-105">
            View Products
          </button>
        </div>
      </section>
    </div>
  );
}

export default Home;