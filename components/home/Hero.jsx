"use client";

import { useState } from "react";
import Image from "next/image";
import { MapPin, Search } from "lucide-react";

export default function Hero() {
  const [activeTab, setActiveTab] = useState("meeting-rooms");
  const [searchQuery, setSearchQuery] = useState("");

  const tabs = [
    { id: "shared-space", label: "Shared Space", icon: "👥" },
    { id: "private-offices", label: "Private Offices", icon: "🏢" },
    { id: "meeting-rooms", label: "Meeting Rooms", icon: "🪑" },
    { id: "virtual-offices", label: "Virtual Offices", icon: "💼" },
  ];

  return (
    <section className="relative h-[600px] flex items-center justify-center">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-office.jpg"
          alt="Modern Office Space"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#3F3533] to-[#4C3F3B00]"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center">
        <h1 className="text-accent text-5xl md:text-6xl font-bold mb-12 leading-tight drop-shadow-lg">
          Office That Fit You
          <br />
          Creative Way To Work
        </h1>

        <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-5xl mx-auto">
          <div className="flex justify-center gap-2 mb-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-8 py-3 rounded-lg transition border ${
                  activeTab === tab.id
                    ? "bg-white border-gray-300 shadow-sm font-medium text-gray-800"
                    : "text-gray-600 border-transparent hover:bg-gray-50"
                }`}
              >
                <span className="text-lg">{tab.icon}</span>
                <span className="text-sm">{tab.label}</span>
              </button>
            ))}
          </div>

          <form className="flex gap-3">
            <div className="flex-1 relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                <Search />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Here..."
                className="w-full pl-12 pr-4 py-3.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            <button
              type="button"
              className="flex items-center space-x-2 px-6 py-3.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition text-gray-700 bg-white"
            >
              <MapPin />
              <span className="text-sm">Search Nearby</span>
            </button>

            <button
              type="submit"
              className="bg-primary text-white px-12 py-3.5 rounded-lg transition font-medium"
            >
              Search
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
