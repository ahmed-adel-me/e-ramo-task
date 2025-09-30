import React from "react";
import Image from "next/image";

export default function ContactUsSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-gray-900 mb-3">Contact Us</h2>
          <p className="text-gray-600 text-xl">We Are Here For Your Help</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <div className="relative grid grid-cols-2 gap-4 lg:gap-8">
            <div className="flex flex-col gap-4">
              <div className="rounded-2xl overflow-hidden shadow-lg relative h-[250px] lg:h-[260px]">
                <Image
                  src="/images/contact-1.jpg"
                  alt="Top left workspace"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-lg relative h-[250px] lg:h-[260px]">
                <Image
                  src="/images/contact-2.jpg"
                  alt="Bottom left workspace"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg relative h-[520px] lg:h-full">
              <Image
                src="/images/work-space.jpg"
                alt="Large workspace"
                fill
                className="object-cover"
              />
            </div>

            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 
    bg-white/30 backdrop-blur-md rounded-full shadow-xl"
            />
          </div>

          <div className="lg:pl-8">
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">
              Please fill the upcoming fields
              <span className="text-red-500">*</span>
            </h3>

            <div className="space-y-6">
              <input
                type="text"
                placeholder="Full Name..."
                className="w-full px-6 py-4 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />

              <input
                type="email"
                placeholder="E-mail..."
                className="w-full px-6 py-4 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />

              <input
                type="tel"
                placeholder="Phone Number..."
                className="w-full px-6 py-4 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />

              <input
                type="text"
                placeholder="City..."
                className="w-full px-6 py-4 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />

              <textarea
                placeholder="Message Text..."
                rows={5}
                className="w-full px-6 py-4 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
              />

              <button className="w-full px-8 py-4 bg-primary hover:bg-primary/90 text-white font-semibold rounded-lg transition-colors text-lg">
                Send
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
