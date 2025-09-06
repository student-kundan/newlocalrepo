import React, { useState, useEffect } from "react";

export default function LandingPage() {
  const [count, setCount] = useState(0);
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  // useEffect to update clock every second
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // A simple component with props
  function FeatureCard({ title, description }) {
    return (
      <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transition">
        <h3 className="text-lg font-bold mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
    );
  }

  return (
    <div className="font-sans text-gray-800">
      {/* Navbar */}
      <nav className="flex justify-between items-center p-4 bg-blue-600 text-white">
        <h1 className="text-xl font-bold">My Landing Page</h1>
        <ul className="flex space-x-6">
          <li><a href="#features" className="hover:underline">Features</a></li>
          <li><a href="#about" className="hover:underline">About</a></li>
          <li><a href="#contact" className="hover:underline">Contact</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <header className="h-[70vh] flex flex-col justify-center items-center text-center bg-gradient-to-r from-blue-400 to-purple-500 text-white">
        <h2 className="text-4xl md:text-6xl font-bold mb-4">Welcome to Our Website</h2>
        <p className="text-lg md:text-2xl mb-6">We build modern and dynamic web solutions</p>
        <button
          onClick={() => setCount(count + 1)}
          className="bg-white text-blue-600 px-6 py-3 rounded-full font-semibold shadow-md hover:bg-gray-100"
        >
          Clicked {count} times
        </button>
        <p className="mt-4">Current Time: {time}</p>
      </header>

      {/* Features Section */}
      <section id="features" className="py-16 px-8 bg-gray-100">
        <h2 className="text-3xl font-bold text-center mb-12">Features</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard title="Fast" description="Lightning fast load times and lag-free interaction." />
          <FeatureCard title="Responsive" description="Layouts that work on all devices, big or small." />
          <FeatureCard title="Dynamic" description="Interactive, engaging UI powered by React.js." />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-8">
        <h2 className="text-3xl font-bold text-center mb-6">About Us</h2>
        <p className="max-w-2xl mx-auto text-center text-gray-600">
          We are passionate developers creating user-friendly web apps. This landing page
          demonstrates React basics: props, components, useState, events, and useEffect.
        </p>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-8 bg-gray-100">
        <h2 className="text-3xl font-bold text-center mb-6">Contact Us</h2>
        <form className="max-w-lg mx-auto flex flex-col space-y-4">
          <input type="text" placeholder="Your Name" className="p-3 rounded border" />
          <input type="email" placeholder="Your Email" className="p-3 rounded border" />
          <textarea placeholder="Message" rows="4" className="p-3 rounded border" />
          <button type="submit" className="bg-blue-600 text-white px-6 py-3 rounded shadow hover:bg-blue-700">
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="p-6 bg-blue-600 text-center text-white">
        © {new Date().getFullYear()} My Landing Page. All rights reserved.
      </footer>
    </div>
  );
}


