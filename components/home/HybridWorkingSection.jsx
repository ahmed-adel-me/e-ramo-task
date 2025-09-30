import React from "react";
import Image from "next/image";

export default function HybridWorkingSection() {
  return (
    <section className="py-16 bg-white ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Hybrid working can work for you
          </h2>
          <p className="text-gray-600 text-lg max-w-5xl mx-auto">
            Hybrid working offers you the freedom to work closer to clients,
            colleagues or home. It's also greener and more cost-effective. With
            over 4,000 locations globally, nobody is better placed than Regus to
            help you make the best of it.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="relative h-96 rounded-2xl overflow-hidden">
            <Image
              src="/images/hybrid-1.jpg"
              alt="Modern workspace with bookshelves"
              fill
              className="object-cover"
            />
          </div>
          <div className="relative h-96 rounded-2xl overflow-hidden">
            <Image
              src="/images/hybrid-2.jpg"
              alt="Open office space with natural light"
              fill
              className="object-cover"
            />
          </div>
          <div className="relative h-96 rounded-2xl overflow-hidden">
            <Image
              src="/images/hybrid-3.jpg"
              alt="Collaborative workspace environment"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
