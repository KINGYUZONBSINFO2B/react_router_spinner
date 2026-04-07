function About() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      <h1 className="text-4xl font-bold text-gray-800 border-b-4 border-blue-500 pb-4 inline-block">
        About Us
      </h1>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="h-48 bg-linear-to-r from-green-400 to-blue-500 flex items-center justify-center">
          <span className="text-6xl">👥</span>
        </div>

        <div className="p-8 space-y-6">
          <p className="text-lg text-gray-600 leading-relaxed">
            We are a passionate team dedicated to building amazing web
            experiences. This page demonstrates how React Router handles
            different routes while maintaining consistent layout components.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-6 rounded-xl">
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                🎯 Our Mission
              </h3>
              <p className="text-gray-600">
                To create intuitive and performant web applications that users
                love.
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl">
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                💡 Our Vision
              </h3>
              <p className="text-gray-600">
                To be the leading example of modern React development patterns.
              </p>
            </div>
          </div>

          <div className="bg-blue-50 p-6 rounded-xl border-l-4 border-blue-500">
            <h3 className="text-xl font-semibold text-blue-800 mb-2">
              Did you notice?
            </h3>
            <p className="text-blue-700">
              The Navbar and Footer stayed exactly the same when you navigated
              here! Only this main content area updated. That's the power of
              React Router's Outlet.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
