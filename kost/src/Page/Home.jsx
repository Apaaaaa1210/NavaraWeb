import React from "react";
import About from "../Page/About";
import Galery from "../Page/Galery";
import Contact from "./Contact";
function Home() {
  return (
    <div>
      <section
        id="Home"
        className="relative + h-screen overflow-hidden font-poppins"
      >
        <div className="absolute -top-32 -left-32 w-[600px] h-[600px] bg-green-300 rounded-full blur-3xl opacity-60" />
        <div className="absolute -top-32 right-0 w-[600px] h-[600px] bg-rose-300 rounded-full blur-3xl opacity-60" />
        <div className="absolute bottom-0 right-32 w-[500px] h-[500px] bg-sky-200 rounded-full blur-3xl opacity-50" />

        <div className="relative z-10 max-w-7xl mx-auto px-8 pt-40">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-16">
            <div className="-translate-y-20 translate-x-14">
              <h1 className="text-6xl lg:text-7xl font-extrabold text-gray-800 leading-tight font-poppins ">
                <span className="block animate-slideLeft">WELCOME TO</span>

                <span className="block text-gray-900 font-poppins animate-slideRight">
                  NAVARA
                </span>
              </h1>

              <p className="mt-6 text-lg text-gray-600 max-w-md font-poppins">
                Modern Architecture for Better Living
              </p>

              <div className="mt-10 flex items-center gap-6">
                <button
                  className="
                  px-7 py-3 rounded-full
                  bg-gradient-to-r from-green-400 to-emerald-400
                  text-white font-semibold
                  shadow-lg
                  hover:scale-105 transition
                "
                >
                  Explore Projects
                </button>

                <button
                  className="
                  px-7 py-3 rounded-full
                  border border-sky-300
                  text-sky-600 font-semibold
                  hover:bg-sky-50 transition
                "
                >
                  Contact Us
                </button>
              </div>
            </div>

            <div className="relative flex justify-center lg:justify-end">
              <img
                src="/src/assets/navara.png"
                alt="Navara Building"
                className="
                w-[280px] md:w-[380px] lg:w-[750px]

                drop-shadow-2xl
                -translate-y-10
                lg:-translate-y-48
              "
              />
            </div>
          </div>
        </div>
      </section>
      <section id="About">
        <About />
      </section>
      <section id="Galery">
        <Galery />
      </section>

      <section>
        <Contact />
      </section>
    </div>
  );
}

export default Home;
