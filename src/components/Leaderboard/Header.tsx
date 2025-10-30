const Header = () => {
  return (
    <>
      <header className="carrom-board-bg text-white py-8 shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-white rounded-full p-3 shadow-lg">
                <i className="fas fa-chess-board text-purple-600 text-3xl"></i>
              </div>
              <div>
                <h1 className="text-4xl font-bold">Carrom Champions</h1>
                <p className="text-purple-200 text-sm">Leaderboard 2024</p>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-4">
              <button className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold shadow-lg hover:bg-purple-50 transition-all transform hover:scale-105 flex items-center space-x-2">
                <i className="fas fa-plus-circle"></i>
                <span>Add Team</span>
              </button>
              {/* this section only mobile device hidden  */}
              <div className="hidden md:flex items-center space-x-6">
                <div className="text-center">
                  <p className="text-3xl font-bold">156</p>
                  <p className="text-purple-200 text-sm">Total Players</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold">342</p>
                  <p className="text-purple-200 text-sm">Matches Played</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
