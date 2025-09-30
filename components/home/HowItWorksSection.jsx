import React from "react";
import Image from "next/image";

export default function HowItWorksSection() {
  const steps = [
    {
      number: "1",
      title: "Book, Reach or Call",
      image: "/images/how-1.jpg",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry",
    },
    {
      number: "2",
      title: "View Location Info",
      image: "/images/how-2.jpg",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry",
    },
    {
      number: "3",
      title: "Search Locations",
      image: "/images/how-3.jpg",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            How <span className="text-primary">It</span> Works
          </h2>
          <p className="text-gray-600 text-xl">
            Coworking & Flexible Office Marketplace | Search & Book Today
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div key={step.number} className="flex flex-col">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent flex items-center justify-center">
                  <span className="text-primary font-bold text-xl">
                    {step.number}
                  </span>
                </div>
                <h3 className="text-2xl font-semibold text-primary">
                  {step.title}
                </h3>
              </div>

              <div className="rounded-2xl overflow-hidden shadow-lg relative h-80 mb-6">
                <Image
                  src={step.image}
                  alt={step.title}
                  fill
                  className="object-cover"
                />
              </div>

              <p className="text-gray-700 text-lg leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
