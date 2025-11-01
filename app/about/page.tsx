import Image from "next/image";

export default function About() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Tentang Kami</h1>
          <p className="text-xl max-w-2xl mx-auto">
            Profesional dalam mengabadikan momen berharga Anda sejak 2015
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6 text-gray-800">Cerita Kami</h2>
              <p className="text-gray-600 mb-4">
                DocsMedia dimulai dari passion kami dalam dunia fotografi dan videografi.
                Sejak 2015, kami telah dipercaya oleh ratusan klien untuk mendokumentasikan
                momen-momen penting dalam hidup mereka.
              </p>
              <p className="text-gray-600 mb-4">
                Dengan tim profesional yang berpengalaman dan peralatan modern, kami berkomitmen
                untuk memberikan hasil terbaik yang tidak hanya memenuhi, tetapi melampaui
                ekspektasi klien kami.
              </p>
              <p className="text-gray-600">
                Setiap proyek adalah cerita unik yang ingin kami abadikan dengan sempurna,
                karena kami percaya bahwa setiap momen berharga layak untuk dikenang selamanya.
              </p>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=800"
                alt="Our Team"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-blue-600 mb-2">500+</div>
              <p className="text-gray-600">Proyek Selesai</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-blue-600 mb-2">300+</div>
              <p className="text-gray-600">Klien Puas</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-blue-600 mb-2">9+</div>
              <p className="text-gray-600">Tahun Pengalaman</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-blue-600 mb-2">15+</div>
              <p className="text-gray-600">Penghargaan</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
            Nilai-Nilai Kami
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">🎯</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Profesionalisme</h3>
              <p className="text-gray-600">
                Kami selalu menjaga standar profesional tertinggi dalam setiap proyek
              </p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">💡</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Kreativitas</h3>
              <p className="text-gray-600">
                Inovasi dan kreativitas adalah kunci dalam setiap karya kami
              </p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">❤️</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Passion</h3>
              <p className="text-gray-600">
                Kami mencintai apa yang kami lakukan dan itu terlihat dalam hasil karya kami
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
            Tim Profesional Kami
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="relative h-64 mb-4 rounded-lg overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400"
                  alt="Team Member"
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-xl font-bold mb-1">John Doe</h3>
              <p className="text-gray-600">Lead Photographer</p>
            </div>
            <div className="text-center">
              <div className="relative h-64 mb-4 rounded-lg overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400"
                  alt="Team Member"
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-xl font-bold mb-1">Sarah Smith</h3>
              <p className="text-gray-600">Creative Director</p>
            </div>
            <div className="text-center">
              <div className="relative h-64 mb-4 rounded-lg overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400"
                  alt="Team Member"
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-xl font-bold mb-1">Mike Johnson</h3>
              <p className="text-gray-600">Videographer</p>
            </div>
            <div className="text-center">
              <div className="relative h-64 mb-4 rounded-lg overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400"
                  alt="Team Member"
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-xl font-bold mb-1">Emily Davis</h3>
              <p className="text-gray-600">Editor</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
