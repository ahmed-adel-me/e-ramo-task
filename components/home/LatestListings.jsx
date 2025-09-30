"use client";

import ListingCard from "./ListingCard";

export default function LatestListings() {
  const listings = [
    {
      id: 1,
      image: "/images/office.jpg",
      status: "Available",
      category: "Shared Area",
      rating: 4.9,
      reviews: 162,
      title: "Spot Co-Working Space",
      description:
        "Chair location is a website where you can search, find and reserve co-working space, including co-working",
      capacity: 12,
      isOpen: true,
      price: 20,
    },
    {
      id: 2,
      image: "/images/office.jpg",
      status: "Hot Selling",
      category: "Meeting Room",
      rating: 4.9,
      reviews: 162,
      title: "Spot Co-Working Space",
      description:
        "Chair location is a website where you can search, find and reserve co-working space, including co-working",
      capacity: 12,
      isOpen: false,
      price: 20,
    },
    {
      id: 3,
      image: "/images/office.jpg",
      status: "Available",
      category: "Private Office",
      rating: 4.9,
      reviews: 162,
      title: "Spot Co-Working Space",
      description:
        "Chair location is a website where you can search, find and reserve co-working space, including co-working",
      capacity: 12,
      isOpen: false,
      price: 20,
    },
    {
      id: 4,
      image: "/images/office.jpg",
      status: "Available",
      category: "Meeting Room",
      rating: 4.9,
      reviews: 162,
      title: "Spot Co-Working Space",
      description:
        "Chair location is a website where you can search, find and reserve co-working space, including co-working",
      capacity: 12,
      isOpen: false,
      price: 20,
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Latest Listings
          </h2>
          <p className="text-gray-600 text-lg">Check our latest listings</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {listings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </div>
    </section>
  );
}
