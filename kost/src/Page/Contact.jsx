import React, { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Nama wajib diisi";
    if (!formData.email.trim()) newErrors.email = "Email wajib diisi";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Email tidak valid";
    if (!formData.subject.trim()) newErrors.subject = "Subjek wajib diisi";
    if (!formData.message.trim()) newErrors.message = "Pesan wajib diisi";

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setStatus("loading");
    setTimeout(() => {
      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setStatus(""), 3000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-pink-50 py-20 px-4 md:px-12">
      <section className="text-center max-w-4xl mx-auto mb-24">
        <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-emerald-600 to-rose-600 bg-clip-text text-transparent mb-6">
          Hubungi Kami
        </h1>
        <p className="text-xl md:text-2xl text-gray-700 max-w-2xl mx-auto leading-relaxed mb-16">
          Punya pertanyaan tentang proyek Navara Living? Tim kami siap membantu!
        </p>
      </section>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-start">
        <div className="space-y-8">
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
                  d="M3 8l7.27 7.27c.883.883 2.317.883 3.2 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Email</h3>
            <p className="text-gray-600">info@navaraliving.com</p>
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
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Telepon</h3>
            <p className="text-gray-600">+62 812-3456-7890</p>
          </div>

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
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Alamat</h3>
            <p className="text-gray-600">
              Jl. Navara No. 123
              <br />
              Surabaya, Jawa Timur
            </p>
          </div>
        </div>

        <div>
          <div className="bg-white/70 backdrop-blur-sm p-8 md:p-12 rounded-3xl shadow-xl border border-white/50 hover:shadow-2xl transition-all duration-300">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-2xl border-2 bg-white/50 backdrop-blur-sm focus:outline-none focus:ring-4 focus:ring-emerald-200 transition-all duration-300 ${
                    errors.name
                      ? "border-rose-300 focus:ring-rose-200"
                      : "border-white/50 focus:border-emerald-400"
                  }`}
                  placeholder="Masukkan nama lengkap Anda"
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-rose-600">{errors.name}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-2xl border-2 bg-white/50 backdrop-blur-sm focus:outline-none focus:ring-4 focus:ring-emerald-200 transition-all duration-300 ${
                    errors.email
                      ? "border-rose-300 focus:ring-rose-200"
                      : "border-white/50 focus:border-emerald-400"
                  }`}
                  placeholder="example@email.com"
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-rose-600">{errors.email}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Subjek
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-2xl border-2 bg-white/50 backdrop-blur-sm focus:outline-none focus:ring-4 focus:ring-emerald-200 transition-all duration-300 ${
                    errors.subject
                      ? "border-rose-300 focus:ring-rose-200"
                      : "border-white/50 focus:border-emerald-400"
                  }`}
                  placeholder="Subjek pesan Anda"
                />
                {errors.subject && (
                  <p className="mt-1 text-sm text-rose-600">{errors.subject}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Pesan
                </label>
                <textarea
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-2xl border-2 resize-vertical bg-white/50 backdrop-blur-sm focus:outline-none focus:ring-4 focus:ring-emerald-200 transition-all duration-300 ${
                    errors.message
                      ? "border-rose-300 focus:ring-rose-200"
                      : "border-white/50 focus:border-emerald-400"
                  }`}
                  placeholder="Ceritakan apa yang ingin Anda tanyakan..."
                />
                {errors.message && (
                  <p className="mt-1 text-sm text-rose-600">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full bg-gradient-to-r from-emerald-600 to-rose-600 text-white py-4 px-8 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === "loading" ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Mengirim...
                  </div>
                ) : status === "success" ? (
                  "✓ Terima kasih!"
                ) : (
                  "Kirim Pesan"
                )}
              </button>
            </form>

            {status === "success" && (
              <div className="mt-6 p-4 bg-emerald-100 border border-emerald-300 rounded-2xl text-emerald-800 text-center font-semibold">
                Pesan berhasil dikirim! Kami akan balas dalam 24 jam.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
