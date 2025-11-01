import ServiceCard from "@/components/ServiceCard";
import Link from "next/link";

export default function Services() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Layanan Kami</h1>
          <p className="text-xl max-w-2xl mx-auto">
            Solusi dokumentasi lengkap untuk berbagai kebutuhan Anda
          </p>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
            Layanan Utama
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ServiceCard
              icon="💒"
              title="Fotografi Pernikahan"
              description="Paket lengkap dokumentasi pernikahan mulai dari prewedding, akad, resepsi hingga album eksklusif."
            />
            <ServiceCard
              icon="🎬"
              title="Videografi Pernikahan"
              description="Video cinematic berkualitas tinggi dengan editing profesional dan music scoring yang indah."
            />
            <ServiceCard
              icon="🎉"
              title="Dokumentasi Acara"
              description="Dokumentasi lengkap untuk seminar, konferensi, workshop, dan acara korporat lainnya."
            />
            <ServiceCard
              icon="🎪"
              title="Event Coverage"
              description="Liputan lengkap untuk konser, festival, pameran, dan acara entertainment."
            />
            <ServiceCard
              icon="📦"
              title="Foto Produk"
              description="Fotografi produk profesional untuk kebutuhan e-commerce dan katalog bisnis Anda."
            />
            <ServiceCard
              icon="🏢"
              title="Company Profile"
              description="Pembuatan video company profile untuk meningkatkan branding dan citra perusahaan."
            />
          </div>
        </div>
      </section>

      {/* Pricing Packages */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
            Paket Layanan
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Basic Package */}
            <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition">
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Paket Basic</h3>
              <div className="text-4xl font-bold text-blue-600 mb-6">
                Rp 5 Juta
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>4 jam liputan</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>1 fotografer</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>100 foto diedit</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>Online gallery</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>Semua file RAW</span>
                </li>
              </ul>
              <Link
                href="/contact"
                className="block text-center bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
              >
                Pilih Paket
              </Link>
            </div>

            {/* Standard Package */}
            <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition border-4 border-blue-600 relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                POPULER
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Paket Standard</h3>
              <div className="text-4xl font-bold text-blue-600 mb-6">
                Rp 10 Juta
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>8 jam liputan</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>2 fotografer</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>300 foto diedit</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>1 videografer</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>Video highlight 5 menit</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>Album foto 20x30</span>
                </li>
              </ul>
              <Link
                href="/contact"
                className="block text-center bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
              >
                Pilih Paket
              </Link>
            </div>

            {/* Premium Package */}
            <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition">
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Paket Premium</h3>
              <div className="text-4xl font-bold text-blue-600 mb-6">
                Rp 20 Juta
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>Full day coverage</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>3 fotografer</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>Semua foto diedit</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>2 videografer</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>Video cinematic 10 menit</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>2 album foto eksklusif</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>Drone coverage</span>
                </li>
              </ul>
              <Link
                href="/contact"
                className="block text-center bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
              >
                Pilih Paket
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
            Layanan Tambahan
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold mb-3 text-gray-800">📸 Prewedding Session</h3>
              <p className="text-gray-600 mb-2">Sesi foto prewedding di lokasi pilihan Anda</p>
              <p className="text-blue-600 font-bold">Mulai dari Rp 3 Juta</p>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold mb-3 text-gray-800">📘 Album Tambahan</h3>
              <p className="text-gray-600 mb-2">Album foto eksklusif dengan kualitas premium</p>
              <p className="text-blue-600 font-bold">Mulai dari Rp 2 Juta</p>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold mb-3 text-gray-800">🚁 Drone Photography</h3>
              <p className="text-gray-600 mb-2">Pengambilan foto dan video dari udara</p>
              <p className="text-blue-600 font-bold">Mulai dari Rp 2 Juta</p>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold mb-3 text-gray-800">🎞️ Same Day Edit</h3>
              <p className="text-gray-600 mb-2">Video highlight di hari yang sama</p>
              <p className="text-blue-600 font-bold">Mulai dari Rp 5 Juta</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Butuh Paket Custom?
          </h2>
          <p className="text-xl mb-8">
            Kami dapat menyesuaikan paket sesuai dengan kebutuhan dan budget Anda
          </p>
          <Link
            href="/contact"
            className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition inline-block"
          >
            Konsultasi Sekarang
          </Link>
        </div>
      </section>
    </div>
  );
}
