import React from "react";
import Layout from "./navigation";

const Home: React.FC = () => {
  return (
    <Layout>
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-16 text-center">
        <div className="container mx-auto px-6">
          <h1 className="text-5xl font-bold mb-4">Welcome to Web Solutions</h1>
          <p className="text-lg mb-6">
            Your one-stop destination for web development, design, and SEO.
          </p>
          <a
            href="/services"
            className="bg-white text-blue-600 py-3 px-6 rounded-lg font-semibold shadow-md hover:bg-gray-100"
          >
            Explore Our Services
          </a>
        </div>
      </section>

      {/* Features Section */}
      <section className="features py-16 bg-gray-100">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-8">Why Choose Us</h2>
          <div className="grid gap-8 grid-cols-1 md:grid-cols-3">
            <div className="feature-card text-center">
              <h3 className="text-xl font-semibold mb-2">Innovative Solutions</h3>
              <p className="text-gray-600">We deliver cutting-edge web technologies tailored to your needs.</p>
            </div>
            <div className="feature-card text-center">
              <h3 className="text-xl font-semibold mb-2">Customer Focused</h3>
              <p className="text-gray-600">Your satisfaction is at the core of everything we do.</p>
            </div>
            <div className="feature-card text-center">
              <h3 className="text-xl font-semibold mb-2">Expert Team</h3>
              <p className="text-gray-600">Our professionals bring years of expertise to every project.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta bg-blue-600 text-white py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to Elevate Your Online Presence?</h2>
        <a
          href="/contact"
          className="bg-white text-blue-600 py-3 px-6 rounded-lg font-semibold shadow-md hover:bg-gray-100"
        >
          Contact Us Today
        </a>
      </section>
    </div>
    </Layout>
  );
};

export default Home;

// working properly
