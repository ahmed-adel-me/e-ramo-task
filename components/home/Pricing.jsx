"use client";

import { useState } from "react";
import { PricingCard } from "./PricingCard";
import { Users, Calendar, Building, Video } from "lucide-react";

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState("monthly");
  const [selectedCategory, setSelectedCategory] = useState("meeting-rooms");

  const categories = [
    { id: "shared-space", label: "Shared Space", icon: Users },
    { id: "meeting-rooms", label: "Meeting Rooms", icon: Calendar },
    { id: "private-offices", label: "Private Offices", icon: Building },
    { id: "virtual-offices", label: "Virtual Offices", icon: Video },
  ];

  const pricingPlans = [
    {
      id: 1,
      name: "Basic",
      subtitle: "For individuals",
      description:
        "Lorem ipsum dolor sit amet doloroli sitiol conse ctetur adipiscing elit.",
      price: 99,
      isPopular: false,
      features: [
        "10 Hours / Week",
        "25 Hours in Shared area / Month",
        "Free 1 hour private office",
        "Up to 3 team members",
      ],
    },
    {
      id: 2,
      name: "Enterprise",
      subtitle: "For mid companies",
      description:
        "Lorem ipsum dolor sit amet doloroli sitiol conse ctetur adipiscing elit.",
      price: 199,
      isPopular: true,
      features: [
        "All analytics features",
        "Up to (1 Million) tracked visits",
        "Premium support",
        "Up to 10 team members",
      ],
    },
    {
      id: 3,
      name: "Enterprise",
      subtitle: "For big companies",
      description:
        "Lorem ipsum dolor sit amet doloroli sitiol conse ctetur adipiscing elit.",
      price: 399,
      isPopular: false,
      features: [
        "All analytics features",
        "Up to (5 Million) tracked visits",
        "Dedicated support",
        "Up to 50 team members",
      ],
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-gray-600 text-sm font-medium tracking-wider uppercase mb-4">
            PRICING
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Lorem ipsum dolor sit amet consectetur adipiscing elit dolor posuere
            vel venenatis eu sit massa volutpat.
          </p>
        </div>

        <div className="flex items-center justify-center gap-4 mb-12">
          <span
            className={`font-medium ${
              billingCycle === "monthly" ? "text-gray-900" : "text-gray-500"
            }`}
          >
            Monthly
          </span>
          <button
            onClick={() =>
              setBillingCycle(
                billingCycle === "monthly" ? "annually" : "monthly"
              )
            }
            className="relative w-16 h-8 bg-primary rounded-full transition"
          >
            <div
              className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${
                billingCycle === "annually" ? "translate-x-8" : ""
              }`}
            ></div>
          </button>
          <span
            className={`font-medium ${
              billingCycle === "annually" ? "text-gray-900" : "text-gray-500"
            }`}
          >
            Annually
          </span>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-lg sticky top-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6">
                Select Form The
                <br />
                Upcoming Options.
              </h3>

              <div className="space-y-2 mb-8">
                {categories.map((category) => {
                  const IconComponent = category.icon;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                        selectedCategory === category.id
                          ? "bg-accent/60 text-gray-900 font-medium"
                          : "text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      <IconComponent className="w-5 h-5" />
                      <span>{category.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="pt-6 border-t border-gray-200">
                <h4 className="font-bold text-gray-900 mb-2">
                  Do you face Any Problems?
                </h4>
                <p className="text-sm text-gray-600 mb-4">
                  Contact us Any time Anyplace
                  <br />
                  we will be Happy.
                </p>
                <div className="flex items-center gap-4">
                  <span className="text-sm font-medium text-gray-900">
                    🎧 Available 24/7
                  </span>
                  <button className="text-sm font-medium text-primary hover:underline">
                    Contact Us
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 grid md:grid-cols-3 gap-6">
            {pricingPlans.map((plan) => (
              <PricingCard key={plan.id} plan={plan} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
