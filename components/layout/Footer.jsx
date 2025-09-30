import Link from "next/link";
import Image from "next/image";
import {
  Facebook,
  Youtube,
  Linkedin,
  Twitter,
  Users,
  Building,
  Calendar,
  Briefcase,
  Mail,
  Bike,
} from "lucide-react";

export default function Footer() {
  const socialLinks = [
    { icon: Facebook, href: "https://facebook.com" },
    { icon: Youtube, href: "https://youtube.com" },
    { icon: Linkedin, href: "https://linkedin.com" },
    { icon: Twitter, href: "https://twitter.com" },
  ];

  const mainPages = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "How It Works", href: "/how-it-works" },
    { label: "Contact Us", href: "/contact" },
    { label: "Membership", href: "/membership" },
  ];

  const products = [
    { icon: Users, label: "Shared Space", href: "/shared-space" },
    { icon: Building, label: "Private Offices", href: "/private-offices" },
    { icon: Calendar, label: "Meeting Rooms", href: "/meeting-rooms" },
    { icon: Briefcase, label: "Virtual Offices", href: "/virtual-offices" },
  ];

  return (
    <footer className="bg-gray-100">
      <div className="bg-white py-16">
        <div className="container mx-auto px-6 text-center">
          <div className="flex justify-center items-center gap-8 mb-6">
            <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center transform -rotate-12">
              <Mail className="w-8 h-8 text-orange-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">
              Subscribe To Our Newsletter
            </h2>
            <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center transform rotate-12">
              <Bike className="w-8 h-8 text-orange-600" />
            </div>
          </div>

          <p className="text-gray-600 mb-8 max-w-xl mx-auto">
            Every couple of weeks we send out an update and a few things that
            have inspired us.
          </p>

          <form
            className="flex gap-4 max-w-2xl mx-auto"
          >
            <input
              type="email"
              placeholder="Write Your Mail Here..."
              className="flex-1 px-6 py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              required
            />
            <button
              type="submit"
              className="bg-primary text-white px-12 py-4 rounded-lg hover:bg-green-900 transition font-medium"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="inline-block mb-6">
              <Image
                src="/images/logo.png"
                alt="Chair Location"
                width={120}
                height={40}
              />
            </Link>
            <div className="flex items-center gap-4">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center"
                  >
                    <IconComponent className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="text-primary text-2xl font-semibold mb-4">
              Main Pages
            </h3>
            <ul className="space-y-3">
              {mainPages.map((page, index) => (
                <li key={index}>
                  <Link
                    href={page.href}
                    className="text-gray-600 hover:text-primary transition"
                  >
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-primary text-2xl font-semibold mb-4">
              Products
            </h3>
            <ul className="space-y-3">
              {products.map((product, index) => {
                const IconComponent = product.icon;
                return (
                  <li key={index}>
                    <Link
                      href={product.href}
                      className="text-gray-600 hover:text-primary transition flex items-center gap-2"
                    >
                      <IconComponent className="w-4 h-4" />
                      {product.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h3 className="text-primary text-2xl font-semibold mb-4">
              Download the
              <br />
              Chair Location App
            </h3>
            <div className="space-y-3">
              <a
                href="https://play.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <Image
                  src="/images/google-play.png"
                  alt="Get it on Google Play"
                  width={150}
                  height={45}
                  className="hover:opacity-80 transition"
                />
              </a>
              <a
                href="https://apps.apple.com"
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <Image
                  src="/images/app-store.png"
                  alt="Download on App Store"
                  width={150}
                  height={45}
                  className="hover:opacity-80 transition"
                />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-300">
        <div className="container mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-600">
            <div className="flex gap-6">
              <Link href="/privacy" className="hover:text-primary transition">
                Privacy & Policy
              </Link>
              <Link href="/terms" className="hover:text-primary transition">
                Terms & Conditions
              </Link>
            </div>
            <p>
              All Copyrights Chair Location | Developed by{" "}
              <a
                href="https://ramo.digital"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                e-RAMO For Digital Solutions
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
