const TopPlayers = () => {
  return (
    <>
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          <i className="fas fa-trophy text-yellow-500 mr-2"></i>
          Top Champions
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {/* 2nd Place */}
          <div className="md:order-1 order-2">
            <div className="bg-white rounded-xl shadow-lg p-6 text-center leaderboard-card mt-8">
              <div className="relative inline-block mb-4">
                <img
                  src="https://ui-avatars.com/api/?name=Sarah+Chen&size=120&background=C0C0C0&color=fff&bold=true"
                  alt="Player 2"
                  className="w-24 h-24 rounded-full mx-auto border-4 border-gray-300"
                />
                <div className="absolute -top-2 -right-2 bg-gray-300 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg rank-badge">
                  2
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-1">
                Sarah Chen
              </h3>
              <p className="text-gray-500 text-sm mb-4">@sarahc</p>
              <div className="flex justify-center mb-4">
                <i className="fas fa-trophy text-5xl trophy-silver"></i>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="bg-purple-50 rounded-lg p-2">
                  <p className="text-2xl font-bold text-purple-600">2,450</p>
                  <p className="text-xs text-gray-600">Points</p>
                </div>
                <div className="bg-green-50 rounded-lg p-2">
                  <p className="text-2xl font-bold text-green-600">85</p>
                  <p className="text-xs text-gray-600">Wins</p>
                </div>
                <div className="bg-blue-50 rounded-lg p-2">
                  <p className="text-2xl font-bold text-blue-600">92%</p>
                  <p className="text-xs text-gray-600">Rate</p>
                </div>
              </div>
            </div>
          </div>

          {/* 1st Place */}
          <div className="md:order-2 order-1">
            <div className="bg-white rounded-xl shadow-2xl p-6 text-center leaderboard-card">
              <div className="relative inline-block mb-4">
                <img
                  src="https://ui-avatars.com/api/?name=Rajesh+Kumar&size=140&background=FFD700&color=fff&bold=true"
                  alt="Player 1"
                  className="w-32 h-32 rounded-full mx-auto border-4 border-yellow-400"
                />
                <div className="absolute -top-2 -right-2 bg-yellow-400 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl rank-badge">
                  1
                </div>
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <i className="fas fa-crown text-yellow-400 text-3xl"></i>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-1">
                Rajesh Kumar
              </h3>
              <p className="text-gray-500 mb-4">@rajeshk</p>
              <div className="flex justify-center mb-4">
                <i className="fas fa-trophy text-6xl trophy-gold"></i>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="bg-purple-50 rounded-lg p-3">
                  <p className="text-3xl font-bold text-purple-600">3,280</p>
                  <p className="text-xs text-gray-600">Points</p>
                </div>
                <div className="bg-green-50 rounded-lg p-3">
                  <p className="text-3xl font-bold text-green-600">102</p>
                  <p className="text-xs text-gray-600">Wins</p>
                </div>
                <div className="bg-blue-50 rounded-lg p-3">
                  <p className="text-3xl font-bold text-blue-600">95%</p>
                  <p className="text-xs text-gray-600">Rate</p>
                </div>
              </div>
            </div>
          </div>

          {/* 3rd Place */}
          <div className="md:order-3 order-3">
            <div className="bg-white rounded-xl shadow-lg p-6 text-center leaderboard-card mt-8">
              <div className="relative inline-block mb-4">
                <img
                  src="https://ui-avatars.com/api/?name=Mohammed+Ali&size=120&background=CD7F32&color=fff&bold=true"
                  alt="Player 3"
                  className="w-24 h-24 rounded-full mx-auto border-4 border-orange-300"
                />
                <div className="absolute -top-2 -right-2 bg-orange-400 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg rank-badge">
                  3
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-1">
                Mohammed Ali
              </h3>
              <p className="text-gray-500 text-sm mb-4">@mali</p>
              <div className="flex justify-center mb-4">
                <i className="fas fa-trophy text-5xl trophy-bronze"></i>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="bg-purple-50 rounded-lg p-2">
                  <p className="text-2xl font-bold text-purple-600">2,180</p>
                  <p className="text-xs text-gray-600">Points</p>
                </div>
                <div className="bg-green-50 rounded-lg p-2">
                  <p className="text-2xl font-bold text-green-600">78</p>
                  <p className="text-xs text-gray-600">Wins</p>
                </div>
                <div className="bg-blue-50 rounded-lg p-2">
                  <p className="text-2xl font-bold text-blue-600">89%</p>
                  <p className="text-xs text-gray-600">Rate</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default TopPlayers;
