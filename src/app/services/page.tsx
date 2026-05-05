import Layout from "../navigation";

export default function Home() {
  return (
    <Layout>
    <div className="services-page">
      {/* Hero Section */}
      <section className="hero bg-indigo-600 text-white py-16 text-center">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl font-bold mb-4">Our Services</h1>
          <p className="text-lg">Empowering businesses with comprehensive web solutions.</p>
        </div>
      </section>

      {/* Services List */}
      <section className="services-list py-16 bg-gray-100"><div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-8">What We Offer</h2>
          <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            <div className="service-card bg-white p-6 rounded-lg shadow-md text-center">
              <h3 className="text-xl font-semibold mb-4">Web Development</h3>
              <p className="text-gray-600">
                Custom websites tailored to your business goals.
              </p>
            </div>
            <div className="service-card bg-white p-6 rounded-lg shadow-md text-center">
              <h3 className="text-xl font-semibold mb-4">UI/UX Design</h3>
              <p className="text-gray-600">
                Intuitive and engaging interfaces for your users.
              </p>
            </div>
            <div className="service-card bg-white p-6 rounded-lg shadow-md text-center">
              <h3 className="text-xl font-semibold mb-4">SEO Optimization</h3>
              <p className="text-gray-600">
                Boost your visibility with our proven SEO strategies.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
    </Layout>
  );
}
