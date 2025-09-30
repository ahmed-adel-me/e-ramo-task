import React from "react";
import Image from "next/image";

export default function TrustedCompaniesSection() {
  const companies = [
    { name: "Al marai", logo: "/images/almarai.png" },
    { name: "Al Rajhi Bank", logo: "/images/alrajhi-bank.png" },
    { name: "Visa", logo: "/images/visa.png" },
    { name: "Slack", logo: "/images/slack.png" },
    { name: "Xbox One", logo: "/images/xbox-one.png" },
    { name: "LinkedIn", logo: "/images/linkedin.png" },
    { name: "Cisco", logo: "/images/cisco.png" },
    { name: "albalad", logo: "/images/albalad.png" },
  ];

  return (
    <section className="py-16 bg-primary relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `repeating-linear-gradient(
            45deg,
            transparent,
            transparent 20px,
            rgba(255,255,255,0.1) 20px,
            rgba(255,255,255,0.1) 22px
          )`,
          }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-white">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Chair Location Is Trusted By The World's Largest Companies.
            </h2>
            <p className="text-white/80 text-lg">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {companies.map((company, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 flex items-center justify-center hover:bg-white/15 transition-colors duration-200"
              >
                <div className="relative w-full h-16">
                  <Image
                    src={company.logo}
                    alt={company.name}
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
