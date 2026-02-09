import React from "react";

const About = () => {
  return (
    <div
      id="About"
      className="min-h-screen bg-gradient-to-br from-green-50 via-white to-pink-50 py-20 px-4 md:px-12"
    >
      <section className="max-w-6xl mx-auto text-center mb-24">
        <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-emerald-600 to-rose-600 bg-clip-text text-transparent mb-6">
          Tentang Navara Living
        </h1>
        <p className="text-xl md:text-2xl text-gray-700 max-w-2xl mx-auto leading-relaxed">
          Kami menciptakan rumah impian yang menyatu dengan alam, menggabungkan
          desain kontemporer dan kenyamanan berkelanjutan untuk gaya hidup
          modern Anda.
        </p>
      </section>

      <section className="grid md:grid-cols-2 gap-16 max-w-6xl mx-auto items-center mb-24">
        <div className="order-2 md:order-1">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Cerita Kami</h2>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            Didirikan di Yogyakarta, Navara Living lahir dari visi untuk
            merevolusi perumahan dengan arsitektur ramah lingkungan. Setiap
            proyek kami menekankan integrasi alam, teknologi cerdas, dan
            kualitas premium.
          </p>
          <div className="grid grid-cols-2 gap-8 mb-8">
            <div>
              <div className="text-3xl font-bold text-emerald-600 mb-2">
                15+
              </div>
              <div className="text-gray-600">Proyek Selesai</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-rose-600 mb-2">500+</div>
              <div className="text-gray-600">Keluarga Bahagia</div>
            </div>
          </div>
          <button className="bg-emerald-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-emerald-700 transition-all duration-300 shadow-lg">
            Lihat Proyek Kami
          </button>
        </div>
        <div className="order-1 md:order-2">
          <div className="relative h-96 bg-gradient-to-r from-emerald-400 to-rose-400 rounded-3xl shadow-2xl overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80')] bg-cover bg-center opacity-80"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto mb-24">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
          Visi & Misi Kami
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white/70 backdrop-blur-sm p-8 rounded-3xl shadow-xl border border-white/50 hover:shadow-2xl transition-all duration-300">
            <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center mb-6">
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Visi</h3>
            <p className="text-gray-600 leading-relaxed">
              Menjadi pemimpin perumahan berkelanjutan di Indonesia, di mana
              setiap rumah adalah harmoni antara manusia, alam, dan inovasi.
            </p>
          </div>
          <div className="bg-white/70 backdrop-blur-sm p-8 rounded-3xl shadow-xl border border-white/50 hover:shadow-2xl transition-all duration-300">
            <div className="w-16 h-16 bg-rose-600 rounded-2xl flex items-center justify-center mb-6">
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Misi</h3>
            <p className="text-gray-600 leading-relaxed">
              Membangun komunitas hunian berkualitas tinggi dengan desain
              inovatif, material ramah lingkungan, dan pelayanan prima.
            </p>
          </div>
        </div>
      </section>

      <section className="text-center max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">
          Siap Memulai Perjalanan Rumah Impian Anda?
        </h2>
        <p className="text-xl text-gray-600 mb-8">
          Hubungi kami untuk konsultasi gratis dan temukan hunian ideal di
          Navara Living.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-emerald-600 text-white px-10 py-4 rounded-full font-semibold hover:bg-emerald-700 transition-all duration-300 shadow-lg">
            Hubungi Kami
          </button>
          <button className="border-2 border-rose-600 text-rose-600 px-10 py-4 rounded-full font-semibold hover:bg-rose-600 hover:text-white transition-all duration-300">
            Jelajahi Proyek
          </button>
        </div>
      </section>
    </div>
  );
};

export default About;
