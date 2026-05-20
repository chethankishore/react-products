import React from "react";

function ContactUs() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white px-6 md:px-16 py-16">
      
      {/* Heading */}
      <div className="text-center mb-16">
        <p className="text-orange-500 uppercase tracking-[6px] font-semibold mb-3">
          Get In Touch
        </p>

        <h1 className="text-5xl md:text-6xl font-black">
          Contact <span className="text-orange-500">Us</span>
        </h1>

        <p className="text-gray-400 mt-5 max-w-2xl mx-auto text-lg">
          Have questions about products, services or collaborations?
          We would love to hear from you.
        </p>
      </div>

      {/* Main Section */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        
        {/* Left Side */}
        <div>
          <div className="bg-white/5 border border-white/10 backdrop-blur-lg rounded-[40px] p-10 shadow-2xl">
            
            <h2 className="text-4xl font-black mb-8">
              Let’s Connect
            </h2>

            <div className="space-y-8">
              
              <div className="flex items-center gap-5">
                <div className="bg-orange-500 w-14 h-14 rounded-2xl flex items-center justify-center text-2xl">
                  📍
                </div>

                <div>
                  <h3 className="text-xl font-bold">
                    Address
                  </h3>

                  <p className="text-gray-400">
                    Hyderabad, India
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <div className="bg-orange-500 w-14 h-14 rounded-2xl flex items-center justify-center text-2xl">
                  📞
                </div>

                <div>
                  <h3 className="text-xl font-bold">
                    Phone
                  </h3>

                  <p className="text-gray-400">
                    +91 98765 43210
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <div className="bg-orange-500 w-14 h-14 rounded-2xl flex items-center justify-center text-2xl">
                  ✉️
                </div>

                <div>
                  <h3 className="text-xl font-bold">
                    Email
                  </h3>

                  <p className="text-gray-400">
                    support@shopverse.com
                  </p>
                </div>
              </div>
            </div>

            {/* Socials */}
            <div className="flex gap-5 mt-10">
              
              <div className="bg-white/10 hover:bg-orange-500 transition-all duration-300 w-14 h-14 rounded-2xl flex items-center justify-center text-2xl cursor-pointer hover:scale-110">
                🌐
              </div>

              <div className="bg-white/10 hover:bg-orange-500 transition-all duration-300 w-14 h-14 rounded-2xl flex items-center justify-center text-2xl cursor-pointer hover:scale-110">
                📸
              </div>

              <div className="bg-white/10 hover:bg-orange-500 transition-all duration-300 w-14 h-14 rounded-2xl flex items-center justify-center text-2xl cursor-pointer hover:scale-110">
                💼
              </div>

              <div className="bg-white/10 hover:bg-orange-500 transition-all duration-300 w-14 h-14 rounded-2xl flex items-center justify-center text-2xl cursor-pointer hover:scale-110">
                🐦
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white/5 border border-white/10 backdrop-blur-lg rounded-[40px] p-10 shadow-2xl">
          
          <h2 className="text-4xl font-black mb-8">
            Send Message
          </h2>

          <form className="space-y-6">
            
            <div>
              <label className="block mb-3 text-gray-300">
                Full Name
              </label>

              <input
                type="text"
                placeholder="Enter your name"
                className="w-full bg-black/40 border border-gray-700 focus:border-orange-500 outline-none px-5 py-4 rounded-2xl"
              />
            </div>

            <div>
              <label className="block mb-3 text-gray-300">
                Email Address
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-black/40 border border-gray-700 focus:border-orange-500 outline-none px-5 py-4 rounded-2xl"
              />
            </div>

            <div>
              <label className="block mb-3 text-gray-300">
                Subject
              </label>

              <input
                type="text"
                placeholder="Enter subject"
                className="w-full bg-black/40 border border-gray-700 focus:border-orange-500 outline-none px-5 py-4 rounded-2xl"
              />
            </div>

            <div>
              <label className="block mb-3 text-gray-300">
                Message
              </label>

              <textarea
                rows="5"
                placeholder="Write your message..."
                className="w-full bg-black/40 border border-gray-700 focus:border-orange-500 outline-none px-5 py-4 rounded-2xl resize-none"
              ></textarea>
            </div>

            <button className="w-full bg-orange-500 hover:bg-orange-600 transition-all duration-300 py-4 rounded-2xl font-bold text-lg hover:scale-[1.02] shadow-lg">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ContactUs;