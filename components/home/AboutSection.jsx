import React from "react";
import { MapPin, Users, Headphones } from "lucide-react";
import Image from "next/image";

export default function AboutSection() {
  const features = [
    {
      icon: MapPin,
      text: "More Than (4652) Location",
    },
    {
      icon: Users,
      text: "We Offer All Amenities in Our All Location",
    },
    {
      icon: Headphones,
      text: "All Kinda Of Supports 24/7",
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-primary mb-6">
              About Chair Location
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              "Chair location" is a website where you can search, find and
              reserve co-working space, including co-working offices, private
              offices, meeting rooms, and virtual offices near you. It shows the
              features and amenities this space can provide. Professionals and
              businesses can then compare all available co-working spaces to
              find one with the services and facilities that best suit their
              requirements.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-6">
              Why Chair Location
            </h3>

            <div className="space-y-6 mb-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent/70 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="pt-2">
                      <p className="text-primary font-medium text-lg">
                        {feature.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-3 bg-primary text-white font-medium rounded-lg transition-colors">
                View Products
              </button>
              <button className="px-8 py-3 bg-white hover:bg-gray-50 text-gray-900 font-medium rounded-lg border-2 border-gray-300 transition-colors">
                Book Now
              </button>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl overflow-hidden shadow-lg relative h-[194px]">
              <Image
                src="/images/about-1.jpg"
                alt="Business meeting"
                fill
                className="object-cover"
              />
            </div>

            <div className="rounded-2xl overflow-hidden shadow-lg relative h-[194px]">
              <Image
                src="/images/about-2.jpg"
                alt="Modern office space"
                fill
                className="object-cover"
              />
            </div>

            <div className="rounded-2xl overflow-hidden shadow-lg relative h-[194px]">
              <Image
                src="/images/about-3.jpg"
                alt="Co-working space"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
