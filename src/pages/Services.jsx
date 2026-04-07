function Services() {
  const services = [
    {
      id: 1,
      name: "Web Development",
      price: "$2,500+",
      icon: "💻",
      color: "bg-blue-500",
    },
    {
      id: 2,
      name: "UI/UX Design",
      price: "$1,800+",
      icon: "🎨",
      color: "bg-purple-500",
    },
    {
      id: 3,
      name: "SEO Optimization",
      price: "$900+",
      icon: "📈",
      color: "bg-green-500",
    },
    {
      id: 4,
      name: "Consulting",
      price: "$150/hr",
      icon: "🤝",
      color: "bg-orange-500",
    },
  ];

  return (
    
    <div className="space-y-8 animate-fade-in">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Our Services</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Discover what we can do for you. Each service is crafted with
          precision and care.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {services.map((service) => (
          <div
            key={service.id}
            className="group bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
          >
            <div
              className={`${service.color} p-6 flex items-center justify-between}`}
            >
              <span className="text-4xl">{service.icon}</span>
              <span className="text-white font-bold text-xl">
                {service.price}
              </span>
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
                {service.name}
              </h3>
              <p className="text-gray-600 mb-4">
                Professional {service.name.toLowerCase()} services tailored to
                your specific needs and goals.
              </p>
              <button className="w-full py-3 rounded-lg border-2 border-gray-300 text-gray-700 font-semibold hover:bg-gray-800 hover:text-white hover:border-gray-800 transition-all">
                Learn More
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-linear-to-r from-indigo-500 to-pink-500 rounded-2xl p-8 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Need something custom?</h2>
        <p className="text-lg mb-6 text-indigo-100">
          We can build exactly what you need.
        </p>
        <button className="bg-white text-indigo-600 px-8 py-3 rounded-full font-bold hover:shadow-lg hover:scale-105 transition-all">
          Contact Us
        </button>
      </div>
    </div>
  );
}

export default Services;