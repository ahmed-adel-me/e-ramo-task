import Link from "next/link";
import Image from "next/image";
import { CiUser } from "react-icons/ci";

export default function Header() {
  const navLinks = [
    { href: "/", label: "Home", active: true },
    { href: "/about", label: "About" },
    { href: "/products", label: "Products" },
    { href: "/how-it-works", label: "How It Works" },
    { href: "/contact", label: "Contact Us" },
    { href: "/membership", label: "Membership" },
  ];

  return (
    <header className="bg-white shadow-sm">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center object-contain h-13">
            <Image
              src="/images/logo.png"
              alt="Ansar Location"
              width={110}
              height={50}
              priority
            />
          </Link>

          <ul className="hidden md:flex items-center space-x-8">
            {navLinks.map(({ href, label, active }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={`font-medium transition ${
                    active
                      ? "text-gray-900 hover:text-primary"
                      : "text-gray-600 hover:text-primary"
                  }`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center space-x-4">
            <select
              className="border border-gray-300 rounded-lg px-3 py-2 text-gray-700 hover:border-primary hover:text-primary transition"
              defaultValue="ar"
            >
              <option value="ar">العربية</option>
              <option value="en">English</option>
            </select>
            <Image
              src="/images/Saudi.svg"
              alt="Arabic"
              width={24}
              height={16}
            />
            <div className="flex items-center space-x-2">
              <button className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary-600 transition font-medium">
                Create Account
              </button>
              <button className="border border-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:border-primary hover:text-primary transition font-medium flex items-center space-x-2">
                <CiUser size={25} />

                <span>Login</span>
              </button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
