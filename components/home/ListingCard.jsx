"use client";

import { useState } from "react";
import Image from "next/image";
import { Heart, Share2, ArrowRight, Users, Calendar } from "lucide-react";

export default function ListingCard({ listing }) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="relative h-64 group">
        <Image
          src={listing.image}
          alt={listing.title}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A29210] to-[#FFFFFF80]"></div>

        <div
          className={`absolute  top-4 left-4 px-4 py-2 rounded-md text-white text-sm font-medium ${
            listing.status === "Available" ? "bg-primary" : "bg-red-500"
          }`}
        >
          {listing.status}
        </div>

        <div className="absolute top-4 right-4 flex gap-2">
          <button className="bg-white p-2 rounded-full shadow-md hover:bg-gray-50 transition">
            <Share2 className="w-5 h-5 text-gray-700" />
          </button>
          <button
            onClick={() => setIsFavorite(!isFavorite)}
            className="bg-white p-2 rounded-full shadow-md hover:bg-gray-50 transition"
          >
            <Heart
              className={`w-5 h-5 ${
                isFavorite ? "fill-red-500 text-red-500" : "text-gray-700"
              }`}
            />
          </button>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="bg-accent/70 p-2 rounded-md text-sm font-medium text-gray-600">
            {listing.category}
          </span>
          <div className="flex items-center gap-1">
            <span className="text-yellow-500">⭐</span>
            <span className="text-sm font-medium text-gray-700">
              {listing.rating} ({listing.reviews} Review)
            </span>
          </div>
        </div>

        <h3 className="text-xl font-semibold text-primary mb-3">
          {listing.title}
        </h3>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {listing.description}
        </p>

        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-gray-700">
            <Users className="w-4 h-4" />
            <span>{listing.capacity} Per</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="w-4 h-4" />
            <span className={listing.isOpen ? "text-primary" : "text-red-500"}>
              {listing.isOpen ? "Open" : "Closed"}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
          <div>
            <p className="text-sm text-gray-500">Starts From :</p>
            <p className="text-lg  text-primary/70">
              {listing.price}AR /HOUR
            </p>
          </div>
          <button className="bg-primary/5 text-white p-3 rounded-full">
            <ArrowRight className="w-5 h-5 text-primary"  />
          </button>
        </div>
      </div>
    </div>
  );
}
