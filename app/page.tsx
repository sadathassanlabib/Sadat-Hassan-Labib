// app/page.tsx
"use client";

import { useState, useEffect } from "react";

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // Persist dark mode in localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem("darkMode");
    if (savedTheme === "true") setDarkMode(true);
  }, []);

  useEffect(() => {
    localStorage.setItem("darkMode", darkMode.toString());
  }, [darkMode]);

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">

        {/* Navbar */}
        <nav className="flex justify-between items-center p-6 shadow-md fixed w-full top-0 left-0 bg-white dark:bg-gray-900 z-50 transition-colors">
          <h1 className="text-xl font-bold hover:text-blue-500 transition-colors cursor-pointer">
            Sadat Hasan
          </h1>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-md bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition"
              aria-label="Toggle Dark Mode"
            >
              {darkMode ? "🌙" : "☀️"}
            </button>
            <button
              className="md:hidden p-2 text-2xl"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle Menu"
            >
              ☰
            </button>
          </div>
          <ul
            className={`md:flex gap-6 font-medium absolute md:static top-full left-0 w-full md:w-auto bg-white dark:bg-gray-900 md:bg-transparent p-6 md:p-0 transition-all duration-300 ${
              menuOpen ? "block" : "hidden"
            }`}
          >
            {["about", "skills", "projects", "contact"].map((section) => (
              <li key={section} className="mb-3 md:mb-0">
                <a
                  href={`#${section}`}
                  className="hover:text-blue-500 transition"
                  onClick={() => setMenuOpen(false)}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Hero */}
        <section className="text-center py-32 px-6 bg-gradient-to-r from-blue-200 via-white to-blue-200 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 transition-colors duration-500 mt-20">
          <h2 className="text-5xl md:text-6xl font-bold mb-4 opacity-0 animate-fadeIn">
            Hi, I'm Sadat 👋
          </h2>
          <p className="text-xl md:text-2xl max-w-2xl mx-auto mb-6 opacity-0 animate-fadeIn delay-200">
            Full-stack developer specializing in MERN stack and Next.js. I build clean, responsive, and user-friendly web apps.
          </p>
          <a
            href="#projects"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition transform hover:scale-105 opacity-0 animate-fadeIn delay-400"
          >
            See My Work
          </a>
        </section>

        {/* About */}
        <section id="about" className="scroll-mt-28 py-16 px-6 max-w-4xl mx-auto opacity-0 animate-fadeIn delay-500">
          <h3 className="text-3xl font-bold mb-6">About Me</h3>
          <p className="leading-relaxed text-lg md:text-xl">
            I'm a Political Science student and self-taught web developer. I love coding, reading books, cycling, traveling,
            experimenting with cooking, and building projects with real-world impact.
          </p>
        </section>

        {/* Skills */}
        <section id="skills" className="scroll-mt-28 py-16 px-6 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold mb-6 opacity-0 animate-fadeIn delay-600">Skills</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {["HTML", "CSS", "JavaScript", "React.js", "Next.js", "Node.js", "MongoDB", "Git & GitHub"].map((skill) => (
                <div
                  key={skill}
                  className="border p-6 rounded-xl shadow-sm hover:shadow-lg transition transform hover:-translate-y-1 opacity-0 animate-fadeIn delay-700 bg-white dark:bg-gray-700"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="scroll-mt-28 py-16 px-6 max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold mb-6 opacity-0 animate-fadeIn delay-800">Projects</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "E-commerce App",
                desc: "Full-stack MERN app with Next.js frontend, cart, and payment integration.",
                link: "#",
              },
              {
                title: "Portfolio Website",
                desc: "Responsive Next.js portfolio with Tailwind CSS and dark mode toggle.",
                link: "#",
              },
              {
                title: "Blog Platform",
                desc: "Next.js blog platform with MongoDB, authentication, and markdown support.",
                link: "#",
              },
            ].map((p, i) => (
              <div
                key={p.title}
                className={`border rounded-xl p-6 shadow-sm hover:shadow-lg transition transform hover:-translate-y-1 opacity-0 animate-fadeIn delay-${900 + i * 100} bg-white dark:bg-gray-700`}
              >
                <h4 className="text-xl font-semibold mb-2">{p.title}</h4>
                <p className="mb-4">{p.desc}</p>
                <a href={p.link} className="text-blue-500 hover:underline">
                  View Project
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-28 py-16 px-6 bg-gray-50 dark:bg-gray-800 text-center transition-colors duration-300 opacity-0 animate-fadeIn delay-1200">
          <h3 className="text-3xl font-bold mb-6">Contact</h3>
          <p className="mb-2">
            Email:{" "}
            <a href="mailto:your@email.com" className="text-blue-500 hover:underline">
              your@email.com
            </a>
          </p>
          <p className="mb-2">
            GitHub:{" "}
            <a href="https://github.com/yourusername" className="text-blue-500 hover:underline">
              github.com/yourusername
            </a>
          </p>
          <p>
            LinkedIn:{" "}
            <a href="#" className="text-blue-500 hover:underline">
              linkedin.com/in/yourprofile
            </a>
          </p>
        </section>

        {/* Footer */}
        <footer className="text-center py-6 border-t border-gray-200 dark:border-gray-700 mt-10">
          © {new Date().getFullYear()} Sadat Hasan. All rights reserved.
        </footer>
      </div>

      {/* Tailwind Animations */}
      <style jsx>{`
        @keyframes fadeIn {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.8s forwards; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-400 { animation-delay: 0.4s; }
        .delay-500 { animation-delay: 0.5s; }
        .delay-600 { animation-delay: 0.6s; }
        .delay-700 { animation-delay: 0.7s; }
        .delay-800 { animation-delay: 0.8s; }
        .delay-900 { animation-delay: 0.9s; }
        .delay-1000 { animation-delay: 1s; }
        .delay-1100 { animation-delay: 1.1s; }
        .delay-1200 { animation-delay: 1.2s; }
      `}</style>
    </div>
  );
}