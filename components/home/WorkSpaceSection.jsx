import React from "react";
import { Users, Building2, Video, Presentation, Tag } from "lucide-react";
import Image from "next/image";

export default function WorkspaceSection() {
  const tabs = [
    { id: "shared", label: "Shared Space", icon: Users },
    { id: "private", label: "Private Offices", icon: Building2 },
    { id: "meeting", label: "Meeting Rooms", icon: Presentation },
    { id: "virtual", label: "Virtual Offices", icon: Video },
  ];

  const features = [
    "Reserved permanent workspace as long as you need",
    "Book a desk by the hour or day in anyplace",
    "A well-prepared place for your service and comfort",
    "Hot desk as often as you need in any place",
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-primary rounded-full p-2 gap-2">
            {tabs.map((tab, index) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-colors ${
                    index === 0
                      ? "bg-white text-gray-900"
                      : "bg-transparent text-white hover:bg-primary/80"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl font-bold text-primary mb-2">
              Shared Space
            </h2>
            <p className="text-2xl text-gray-600 mb-6">(CO Work Space)</p>

            <p className="text-gray-700 text-lg leading-relaxed mb-8">
              Rent as many desks as you need in a dynamic, shared office space.
              Business Address and storage options included.
            </p>

            <ul className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-300 mt-0.5" />
                  <span className="text-gray-700 text-lg">{feature}</span>
                </li>
              ))}
            </ul>

            <div className="border-t border-gray-300 my-6" />

            <div className="flex items-center gap-3 mb-8">
              <Tag className="w-6 h-6 text-gray-600" />
              <span className="text-gray-700 text-lg">
                Price Starting From:{" "}
                <span className="font-bold text-gray-900">1250 EGP</span>
              </span>
            </div>

            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-3 bg-primary hover:bg-primary/90 text-white font-semibold rounded-lg transition-colors">
                Book Now
              </button>
              <button className="px-8 py-3 bg-white hover:bg-gray-50 text-gray-700 font-semibold rounded-lg border-2 border-gray-300 transition-colors">
                Learn More
              </button>
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-2xl relative h-[600px]">
            <Image
              src="/images/work-space.jpg"
              alt="Shared Space"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
