import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Hero Section */}
      <div className="text-center py-16 bg-linear-to-r from-blue-500 to-purple-600 rounded-2xl text-white shadow-xl">
        <h1 className="text-5xl font-bold mb-4">Welcome to MyApp</h1>
        <p className="text-xl mb-8 text-blue-100">
          Experience seamless navigation with React Router
        </p>
        <Link
          to="/services"
          className="inline-block bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all"
        >
          Explore Services →
        </Link>
      </div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {[
          {
            icon: "⚡",
            title: "Fast",
            desc: "Lightning quick page loads with Vite",
          },
          { icon: "🎨", title: "Beautiful", desc: "Styled with Tailwind CSS" },
          {
            icon: "🧭",
            title: "Intuitive",
            desc: "Client-side routing with React Router",
          },
        ].map((feature, idx) => (
          <div
            key={idx}
            className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow"
          >
            <div className="text-4xl mb-3">{feature.icon}</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              {feature.title}
            </h3>
            <p className="text-gray-600">{feature.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
