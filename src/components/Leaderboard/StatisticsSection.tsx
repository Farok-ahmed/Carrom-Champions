const StatisticsSection = () => {
  return (
    <>
      <section className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6 text-center transform hover:scale-105 transition-transform">
          <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="fas fa-users text-purple-600 text-2xl stats-icon" />
          </div>
          <p className="text-3xl font-bold text-gray-800 mb-2">156</p>
          <p className="text-gray-600">Active Players</p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 text-center transform hover:scale-105 transition-transform">
          <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="fas fa-gamepad text-green-600 text-2xl stats-icon" />
          </div>
          <p className="text-3xl font-bold text-gray-800 mb-2">342</p>
          <p className="text-gray-600">Total Matches</p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 text-center transform hover:scale-105 transition-transform">
          <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="fas fa-trophy text-yellow-600 text-2xl stats-icon" />
          </div>
          <p className="text-3xl font-bold text-gray-800 mb-2">45</p>
          <p className="text-gray-600">Tournaments</p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 text-center transform hover:scale-105 transition-transform">
          <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="fas fa-fire text-red-600 text-2xl stats-icon" />
          </div>
          <p className="text-3xl font-bold text-gray-800 mb-2">28</p>
          <p className="text-gray-600">Days Active</p>
        </div>
      </section>
    </>
  );
};

export default StatisticsSection;
