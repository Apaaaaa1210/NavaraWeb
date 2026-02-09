import React, { useState, useEffect, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Navbar = () => {
  const [active, setActive] = useState("Home");
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    let current = "Home";

    const updateActiveSection = () => {
      const scrollY = window.pageYOffset;
      const navbarHeight = 100;

      sections.forEach((section) => {
        const sectionTop = section.offsetTop - navbarHeight;
        const sectionHeight = section.clientHeight;

        if (
          scrollY >= sectionTop - 100 &&
          scrollY < sectionTop + sectionHeight - 100
        ) {
          current = section.getAttribute("id");
        }
      });

      setActive(current);
    };

    window.addEventListener("scroll", updateActiveSection);
    updateActiveSection();

    return () => window.removeEventListener("scroll", updateActiveSection);
  }, []);

  useEffect(() => {
    if (location.pathname === "/galery") setActive("Galery");
    else if (location.pathname === "/about") setActive("About");
    else if (location.pathname === "/") setActive("Home");
  }, [location.pathname]);

  const scrollTo = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleNav = (item) => {
    setActive(item);

    if (location.pathname === "/") {
      scrollTo(item);
    } else {
      navigate("/");
      setTimeout(() => scrollTo(item), 300);
    }
  };

  return (
    <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-6xl">
      <nav className="animate-navbarIn">
        <div className="flex items-center justify-between bg-white/70 backdrop-blur-xl border border-white/40 shadow-lg rounded-full px-8 py-3 font-poppins">
          <h2 className="font-bold text-xl text-sky-500 tracking-wide font-poppins">
            Navara
          </h2>

          <div className="flex items-center gap-9 text-gray-600 font-poppins">
            {["Home", "About", "Galery", "Contact"].map((item) => (
              <button
                key={item}
                onClick={() => handleNav(item)}
                className={`relative transition-all duration-300 hover:text-sky-600 cursor-pointer ${
                  active === item
                    ? "text-sky-600 after:absolute after:-bottom-2 after:left-0 after:w-full after:h-[2px] after:bg-sky-500 after:rounded-full"
                    : ""
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <button
            onClick={() => handleNav("Contact")}
            className="px-6 py-2 rounded-full bg-gradient-to-r from-sky-400 to-teal-400 text-white text-sm font-semibold shadow-md hover:scale-105 transition"
          >
            Contact Us
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
