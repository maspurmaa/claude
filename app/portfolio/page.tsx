"use client";

import PortfolioItem from "@/components/PortfolioItem";
import { useState } from "react";

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("all");

  const portfolioItems = [
    {
      id: 1,
      title: "Pernikahan Sarah & John",
      category: "wedding",
      imageUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800",
    },
    {
      id: 2,
      title: "Pernikahan Rina & Budi",
      category: "wedding",
      imageUrl: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800",
    },
    {
      id: 3,
      title: "Konser Musik Live",
      category: "event",
      imageUrl: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800",
    },
    {
      id: 4,
      title: "Corporate Event",
      category: "corporate",
      imageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800",
    },
    {
      id: 5,
      title: "Fashion Product",
      category: "product",
      imageUrl: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800",
    },
    {
      id: 6,
      title: "Seminar Teknologi",
      category: "event",
      imageUrl: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800",
    },
    {
      id: 7,
      title: "Prewedding Session",
      category: "wedding",
      imageUrl: "https://images.unsplash.com/photo-1525258638922-62c72b5c60e2?w=800",
    },
    {
      id: 8,
      title: "Tech Company Profile",
      category: "corporate",
      imageUrl: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800",
    },
    {
      id: 9,
      title: "Elektronik Product",
      category: "product",
      imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
    },
    {
      id: 10,
      title: "Festival Musik",
      category: "event",
      imageUrl: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800",
    },
    {
      id: 11,
      title: "Restaurant Company Profile",
      category: "corporate",
      imageUrl: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800",
    },
    {
      id: 12,
      title: "Cosmetic Product",
      category: "product",
      imageUrl: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800",
    },
  ];

  const filteredItems = activeFilter === "all"
    ? portfolioItems
    : portfolioItems.filter(item => item.category === activeFilter);

  const getCategoryName = (category: string) => {
    switch (category) {
      case "wedding": return "Pernikahan";
      case "event": return "Acara";
      case "corporate": return "Korporat";
      case "product": return "Produk";
      default: return category;
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Portofolio Kami</h1>
          <p className="text-xl max-w-2xl mx-auto">
            Koleksi karya terbaik kami yang telah dipercaya oleh berbagai klien
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-gray-50 sticky top-16 z-40">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => setActiveFilter("all")}
              className={`px-6 py-2 rounded-full font-semibold transition ${
                activeFilter === "all"
                  ? "bg-blue-600 text-white"
                  : "bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              Semua
            </button>
            <button
              onClick={() => setActiveFilter("wedding")}
              className={`px-6 py-2 rounded-full font-semibold transition ${
                activeFilter === "wedding"
                  ? "bg-blue-600 text-white"
                  : "bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              Pernikahan
            </button>
            <button
              onClick={() => setActiveFilter("event")}
              className={`px-6 py-2 rounded-full font-semibold transition ${
                activeFilter === "event"
                  ? "bg-blue-600 text-white"
                  : "bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              Acara
            </button>
            <button
              onClick={() => setActiveFilter("corporate")}
              className={`px-6 py-2 rounded-full font-semibold transition ${
                activeFilter === "corporate"
                  ? "bg-blue-600 text-white"
                  : "bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              Korporat
            </button>
            <button
              onClick={() => setActiveFilter("product")}
              className={`px-6 py-2 rounded-full font-semibold transition ${
                activeFilter === "product"
                  ? "bg-blue-600 text-white"
                  : "bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              Produk
            </button>
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <PortfolioItem
                key={item.id}
                title={item.title}
                category={getCategoryName(item.category)}
                imageUrl={item.imageUrl}
              />
            ))}
          </div>
          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600 text-xl">Tidak ada item untuk kategori ini</p>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-blue-600 mb-2">500+</div>
              <p className="text-gray-600">Proyek Selesai</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-blue-600 mb-2">250+</div>
              <p className="text-gray-600">Pernikahan</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-blue-600 mb-2">150+</div>
              <p className="text-gray-600">Event Korporat</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-blue-600 mb-2">100+</div>
              <p className="text-gray-600">Video Produksi</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Ingin Proyek Anda Menjadi Bagian Dari Portofolio Kami?
          </h2>
          <p className="text-xl mb-8">
            Hubungi kami sekarang dan mari kita ciptakan karya luar biasa bersama
          </p>
          <a
            href="/contact"
            className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition inline-block"
          >
            Mulai Proyek Anda
          </a>
        </div>
      </section>
    </div>
  );
}
