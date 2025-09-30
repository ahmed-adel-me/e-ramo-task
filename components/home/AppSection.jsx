import React from "react";
import Image from "next/image";

export default function AppSection() {
  return (
    <section className="pt-16 bg-accent/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative flex justify-center lg:justify-start">
            <div className="relative w-full max-w-md">
              <Image
                src="/images/iPhone-12.png"
                alt="Chair Location App on iPhone"
                width={400}
                height={800}
                className="w-full h-auto"
              />
            </div>
          </div>

          <div className="">
            <div className="absolute hidden lg:block top-10 right-4 lg:right-0 w-32 h-32 lg:w-40 lg:h-40">
              <Image
                src="/images/hand pointing.png"
                alt="Hand pointing"
                width={160}
                height={160}
                className="w-full h-auto"
              />
            </div>

            <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-6 text-nowrap">
              Explore The Chair Location App
            </h2>
            <p className="text-gray-600 text-lg mb-8">
              Hybrid working offers you the freedom to work closer to clients,
              colleagues or home.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#" className="inline-block">
                <Image
                  src="/images/google-play.png"
                  alt="Get it on Google Play"
                  width={180}
                  height={60}
                  className="h-14 w-auto"
                />
              </a>
              <a href="#" className="inline-block">
                <Image
                  src="/images/app-store.png"
                  alt="Download on the App Store"
                  width={180}
                  height={60}
                  className="h-14 w-auto"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
