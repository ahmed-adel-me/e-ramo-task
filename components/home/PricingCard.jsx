"use client";

import { Check, Sparkles } from "lucide-react";

export function PricingCard({ plan }) {
  return (
    <div
      className={`rounded-3xl p-8 ${
        plan.isPopular
          ? "bg-primary text-white shadow-2xl scale-105"
          : "bg-white text-gray-900 shadow-lg"
      } transition-transform hover:scale-105`}
    >
      {plan.isPopular && (
        <div className="flex items-center gap-2 bg-white/10 rounded-md w-full justify-center py-2 mb-6">
          <Sparkles className="w-4 h-4" />
          <span className="text-sm font-medium">Popular Plan (Best Sales)</span>
        </div>
      )}

      <p
        className={`text-sm mb-2 ${
          plan.isPopular ? "text-green-200" : "text-gray-600"
        }`}
      >
        {plan.subtitle}
      </p>
      <h3 className="text-3xl font-bold mb-4">{plan.name}</h3>
      <p
        className={`text-sm mb-6 ${
          plan.isPopular ? "text-green-200" : "text-gray-600"
        }`}
      >
        {plan.description}
      </p>

      <div className="mb-8">
        <span className="text-5xl font-bold">SAR{plan.price}</span>
        <span
          className={`text-lg ml-2 ${
            plan.isPopular ? "text-green-200" : "text-gray-600"
          }`}
        >
          /monthly
        </span>
      </div>

      <div className="mb-8">
        <h4 className="font-bold text-lg mb-4">What's included</h4>
        <ul className="space-y-3">
          {plan.features.map((feature, index) => (
            <li key={index} className="flex items-start gap-3">
              <div
                className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                  plan.isPopular ? "bg-primary/50" : "bg-primary"
                }`}
              >
                <Check className="w-3 h-3 text-white" />
              </div>
              <span className="text-sm">{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <button
        className={`w-full py-4 rounded-full font-medium transition ${
          plan.isPopular
            ? "bg-white text-green-900 hover:bg-gray-100"
            : "bg-primary text-white"
        }`}
      >
        Get started
      </button>
    </div>
  );
}
