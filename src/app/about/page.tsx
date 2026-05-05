import React from "react";
import Layout from "../navigation";


const AboutUs: React.FC = () => {
  return (
    <Layout>
      <div className="about-us-page">
        {/* Hero Section */}
        <section className="hero bg-gray-200 text-center py-16">
          <h1 className="text-4xl font-bold mb-4">About Us</h1>
          <p className="text-lg text-gray-600">
            We’re a team of passionate individuals dedicated to excellence.
          </p>
        </section>
  

        {/* Team Section */}
        <section className="team py-16 px-8 bg-white">
          <h2 className="text-3xl font-bold text-center mb-8">Our Team</h2>
          <div className="team-grid grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {/* Example of a team member card */}
            <div className="team-card bg-gray-100 p-6 rounded-lg shadow-md text-center">
            <img
                src="/bhavin.jpg"
                alt="Team Member"
                className="w-24 h-24 rounded-full mx-auto mb-4"
              />
              <h3 className="text-xl font-semibold">Bhavin Suthar</h3>
              <p className="text-gray-500">CEO & Founder</p>
            </div>
            {/* Add more team member cards here */}
            <div className="team-card bg-gray-100 p-6 rounded-lg shadow-md text-center">
              <img
                src="/Shaina.jpg"
                alt="Team Member"
                className="w-24 h-24 rounded-full mx-auto mb-4"
              />
              <h3 className="text-xl font-semibold">Shaina Bharuchwala</h3>
              <p className="text-gray-500">Finance Maneger</p>
            </div>
            {/* Example of a team member card */}
            <div className="team-card bg-gray-100 p-6 rounded-lg shadow-md text-center">
              <img
                src="/Mustafa.jpg"
                alt="Team Member"
                className="w-24 h-24 rounded-full mx-auto mb-4"
              />
              <h3 className="text-xl font-semibold">Mustafa Ahmed</h3>
              <p className="text-gray-500">Project Manager</p>
            </div>
            {/* Example of a team member card */}
            <div className="team-card bg-gray-100 p-6 rounded-lg shadow-md text-center">
              <img
                src="/Hiral.jpg"
                alt="Team Member"
                className="w-24 h-24 rounded-full mx-auto mb-4"
              />
              <h3 className="text-xl font-semibold">Hiral Sutariya</h3>
              <p className="text-gray-500">Senior Team Leader</p>
            </div>

            {/* Example of a team member card */}
            <div className="team-card bg-gray-100 p-6 rounded-lg shadow-md text-center">
              <img
                src="/Harsh.jpg"
                alt="Team Member"
                className="w-24 h-24 rounded-full mx-auto mb-4"
              />
              <h3 className="text-xl font-semibold">Harsh Sachaniya</h3>
              <p className="text-gray-500">Team Leader & Manager</p>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="mission bg-gray-50 py-16 px-8">
          <h2 className="text-3xl font-bold text-center mb-8">Our Mission</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto text-center">
            Our mission is to empower businesses with innovative solutions that
            drive growth and success.
          </p>
        </section>
      </div>
    </Layout>
  );
};

export default AboutUs;
