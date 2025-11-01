import Link from "next/link";
import ServiceCard from "@/components/ServiceCard";
import Testimonial from "@/components/Testimonial";
import PortfolioItem from "@/components/PortfolioItem";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">
            Abadikan Momen Berharga Anda
          </h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Layanan dokumentasi foto dan video profesional untuk pernikahan, acara, dan kebutuhan bisnis Anda
          </p>
          <Link
            href="/contact"
            className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition inline-block"
          >
            Konsultasi Gratis
          </Link>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
            Layanan Kami
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ServiceCard
              icon="📸"
              title="Fotografi Pernikahan"
              description="Dokumentasi lengkap untuk hari istimewa Anda dengan hasil yang memukau dan berkualitas tinggi."
            />
            <ServiceCard
              icon="🎥"
              title="Videografi Acara"
              description="Rekaman video profesional untuk berbagai acara, dari seminar hingga konser musik."
            />
            <ServiceCard
              icon="🏢"
              title="Company Profile"
              description="Pembuatan video company profile untuk meningkatkan citra dan branding perusahaan Anda."
            />
          </div>
          <div className="text-center mt-8">
            <Link
              href="/services"
              className="text-blue-600 font-semibold hover:underline"
            >
              Lihat Semua Layanan →
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
            Mengapa Memilih Kami?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl mb-4">⭐</div>
              <h3 className="font-bold text-xl mb-2">Profesional</h3>
              <p className="text-gray-600">Tim berpengalaman dengan peralatan modern</p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">💎</div>
              <h3 className="font-bold text-xl mb-2">Kualitas Terbaik</h3>
              <p className="text-gray-600">Hasil foto dan video berkualitas premium</p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">⚡</div>
              <h3 className="font-bold text-xl mb-2">Cepat & Tepat</h3>
              <p className="text-gray-600">Pengerjaan sesuai deadline yang dijanjikan</p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">💰</div>
              <h3 className="font-bold text-xl mb-2">Harga Kompetitif</h3>
              <p className="text-gray-600">Paket layanan dengan harga terjangkau</p>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
            Portofolio Kami
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <PortfolioItem
              title="Pernikahan Sarah & John"
              category="Wedding Photography"
              imageUrl="https://images.unsplash.com/photo-1519741497674-611481863552?w=800"
            />
            <PortfolioItem
              title="Konser Musik Live"
              category="Event Videography"
              imageUrl="https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800"
            />
            <PortfolioItem
              title="Corporate Event"
              category="Company Profile"
              imageUrl="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800"
            />
          </div>
          <div className="text-center mt-8">
            <Link
              href="/portfolio"
              className="text-blue-600 font-semibold hover:underline"
            >
              Lihat Semua Portofolio →
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
            Testimoni Klien
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Testimonial
              name="Sarah Wijaya"
              role="Pengantin"
              content="Hasilnya luar biasa! Tim sangat profesional dan membuat kami nyaman di hari pernikahan. Highly recommended!"
              rating={5}
            />
            <Testimonial
              name="PT. Global Tech"
              role="Corporate Client"
              content="Video company profile yang dibuat sangat memukau dan sesuai dengan ekspektasi kami. Terima kasih!"
              rating={5}
            />
            <Testimonial
              name="Budi Santoso"
              role="Event Organizer"
              content="Dokumentasi acara yang sangat memuaskan. Semua momen penting berhasil diabadikan dengan sempurna."
              rating={5}
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Siap Untuk Memulai Proyek Anda?
          </h2>
          <p className="text-xl mb-8">
            Hubungi kami sekarang untuk konsultasi gratis dan penawaran terbaik
          </p>
          <Link
            href="/contact"
            className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition inline-block"
          >
            Hubungi Kami
          </Link>
        </div>
      </section>
    </div>
  );
}
