import React from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

export default function RecentArticlesSection() {
  const articles = [
    {
      id: 1,
      image: "/images/article-1.jpg",
      author: "Mohamed MO",
      date: "20 Apr 2024",
      title: "Blog Title Here",
      excerpt:
        "In the realm of modern business operations, a Point of Sale (POS) system serves as more than just a too...",
    },
    {
      id: 2,
      image: "/images/article-2.jpg",
      author: "Mohamed MO",
      date: "20 Apr 2024",
      title: "Blog Title Here",
      excerpt:
        "In the realm of modern business operations, a Point of Sale (POS) system serves as more than just a too...",
    },
    {
      id: 3,
      image: "/images/article-3.jpg",
      author: "Mohamed MO",
      date: "20 Apr 2024",
      title: "Blog Title Here",
      excerpt:
        "One of the primary functions of a POS system is to process transactions and handle sensitive custome...",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-start mb-12">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-2">
              Our Recent Articles
            </h2>
            <p className="text-gray-600 text-lg">
              Stay Informed with Our Latest Insights
            </p>
          </div>

          <div className="flex gap-2">
            <button className="w-10 h-10 rounded-full border-2 border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors">
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
            <button className="w-10 h-10 rounded-full border-2 border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors">
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <article key={article.id} className="flex flex-col">
              <div className="rounded-2xl overflow-hidden shadow-lg relative h-64 mb-6">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="flex justify-between items-center mb-3">
                <span className="text-gray-500 text-sm">{article.author}</span>
                <span className="text-gray-500 text-sm">{article.date}</span>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {article.title}
              </h3>

              <p className="text-gray-600 text-base leading-relaxed mb-4 flex-grow">
                {article.excerpt}
              </p>

              <a
                href="#"
                className="inline-flex items-center gap-2 text-gray-900 font-semibold hover:text-primary transition-colors"
              >
                Read More
                <ArrowRight className="w-5 h-5" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
