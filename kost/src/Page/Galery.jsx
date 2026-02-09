import React, { useState } from "react";

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const projects = [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
      alt: "Navara Residence 1",
      category: "Residence",
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1600566752355-3571d8cfdf7c?w=600",
      alt: "Navara Villa",
      category: "Villa",
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800",
      alt: "Navara Modern House",
      category: "Residence",
    },
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1600607687939-dddc9230e396?w=600",
      alt: "Navara Green Home",
      category: "Eco Home",
    },
    {
      id: 5,
      src: "https://images.unsplash.com/photo-1600585154526-990dced4cb0d?w=800",
      alt: "Navara Luxury",
      category: "Villa",
    },
    {
      id: 6,
      src: "https://images.unsplash.com/photo-1600566751269-770b4ccfef8c?w=700",
      alt: "Navara Interior",
      category: "Interior",
    },
    {
      id: 7,
      src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=500",
      alt: "Navara Pool",
      category: "Residence",
    },
    {
      id: 8,
      src: "https://images.unsplash.com/photo-1600566752355-3571d8cfdf7c?w=800",
      alt: "Navara Garden",
      category: "Eco Home",
    },
  ];

  return (
    <div
      id="Galery"
      className="min-h-screen bg-gradient-to-br from-green-50 via-white to-pink-50 py-20 px-4 md:px-12"
    >
      <section className="text-center max-w-4xl mx-auto mb-24">
        <h1 className="relative translate-y-2 text-5xl md:text-7xl font-bold bg-gradient-to-r from-emerald-600 to-rose-600 bg-clip-text text-transparent mb-6">
          Galeri Proyek
        </h1>
        <p className="text-xl md:text-2xl text-gray-700 max-w-2xl mx-auto leading-relaxed">
          Jelajahi keindahan arsitektur Navara Living dari berbagai sudut.
          Setiap foto menceritakan kisah hunian impian.
        </p>
      </section>

      <div className="flex flex-wrap justify-center gap-4 mb-16 max-w-4xl mx-auto">
        {["All", "Residence", "Villa", "Eco Home", "Interior"].map(
          (category) => (
            <button
              key={category}
              className="px-6 py-3 bg-white/50 backdrop-blur-sm rounded-full font-semibold text-gray-700 hover:bg-white hover:shadow-lg transition-all duration-300 border border-white/50"
            >
              {category}
            </button>
          ),
        )}
      </div>

      <div className="max-w-6xl mx-auto columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6 mb-20">
        {projects.map((project) => (
          <div
            key={project.id}
            className="break-inside-avoid mb-6 group cursor-pointer"
            onClick={() => setSelectedImage(project)}
          >
            <div className="relative overflow-hidden rounded-3xl shadow-xl group-hover:shadow-2xl transition-all duration-500 hover:scale-[1.02]">
              <img
                src={project.src}
                alt={project.alt}
                className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end p-6">
                <div>
                  <h3 className="text-white font-bold text-xl mb-1">
                    {project.alt}
                  </h3>
                  <p className="text-white/90 text-sm">{project.category}</p>
                </div>
              </div>
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <div className="w-12 h-12 bg-white/90 backdrop-blur-sm rounded-2xl flex items-center justify-center hover:bg-white cursor-pointer">
                  <svg
                    className="w-6 h-6 text-gray-700"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 z-[9999] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl max-h-[90vh] w-full h-full flex items-center justify-center">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 text-white hover:text-rose-400 text-2xl font-bold"
            >
              ✕
            </button>
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="w-full h-auto max-h-[80vh] object-contain"
            />
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white text-center max-w-md">
              <h3 className="text-2xl font-bold mb-2">{selectedImage.alt}</h3>
              <p className="text-lg opacity-90">{selectedImage.category}</p>
            </div>
          </div>
        </div>
      )}

      <section className="text-center max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">
          Tertarik dengan Proyek Navara?
        </h2>
        <p className="text-xl text-gray-600 mb-8">
          Hubungi kami untuk informasi lengkap dan jadwal kunjungan lokasi.
        </p>
        <button className="bg-emerald-600 text-white px-10 py-4 rounded-full font-semibold hover:bg-emerald-700 transition-all duration-300 shadow-lg">
          Konsultasi Gratis
        </button>
      </section>
    </div>
  );
};

export default Gallery;
