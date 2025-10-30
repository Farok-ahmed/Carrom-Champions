const Modal = () => {
  return (
    <>
      <div
        id="addTeamModal"
        className="hidden fixed inset-0 z-50 overflow-y-auto modal-overlay"
      >
        <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
          {/* Background overlay, show/hide based on modal state. */}
          <div className="fixed inset-0 transition-opacity" aria-hidden="true">
            <div className="absolute inset-0 bg-gray-500 opacity-75"></div>
          </div>

          {/* Modal Content */}
          <div className="inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full modal-content">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-purple-600 to-purple-800 px-6 py-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="bg-white rounded-full p-2">
                    <i className="fas fa-users text-purple-600 text-xl"></i>
                  </div>
                  <h3 className="text-2xl font-bold text-white">
                    Add New Team
                  </h3>
                </div>
                <button className="text-white hover:text-purple-200 transition-colors">
                  <i className="fas fa-times text-2xl"></i>
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <form className="px-6 py-6">
              <div className="space-y-5">
                {/* Team Name */}
                <div>
                  <label
                    htmlFor="teamName"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    <i className="fas fa-shield-alt text-purple-600 mr-2"></i>
                    Team Name
                  </label>
                  <input
                    type="text"
                    id="teamName"
                    name="teamName"
                    required
                    placeholder="Enter team name"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all outline-none"
                  />
                </div>

                {/* Player 1 Name */}
                <div>
                  <label
                    htmlFor="player1"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    <i className="fas fa-user text-purple-600 mr-2"></i>Player 1
                    Name
                  </label>
                  <input
                    type="text"
                    id="player1"
                    name="player1"
                    required
                    placeholder="Enter player 1 name"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all outline-none"
                  />
                </div>
                {/* Player 2 Name */}
                <div>
                  <label
                    htmlFor="player2"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    <i className="fas fa-user text-purple-600 mr-2"></i>Player 2
                    Name
                  </label>
                  <input
                    type="text"
                    id="player2"
                    name="player2"
                    required
                    placeholder="Enter player 2 name"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all outline-none"
                  />
                </div>
                {/* Team Color */}
                <div>
                  <label
                    htmlFor="teamColor"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    <i className="fas fa-palette text-purple-600 mr-2"></i>Team
                    Color
                  </label>
                  <div className="flex space-x-3">
                    <input
                      type="color"
                      id="teamColor"
                      name="teamColor"
                      value="#8B5CF6"
                      className="w-20 h-12 border-2 border-gray-300 rounded-lg cursor-pointer"
                    />
                    <input
                      type="text"
                      id="teamColorHex"
                      value="#8B5CF6"
                      placeholder="#8B5CF6"
                      className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all outline-none"
                      readOnly
                    />
                  </div>
                </div>

                {/* Initial Points */}
                <div>
                  <label
                    htmlFor="initialPoints"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    <i className="fas fa-star text-purple-600 mr-2"></i>Initial
                    Points
                  </label>
                  <input
                    type="number"
                    id="initialPoints"
                    name="initialPoints"
                    value="0"
                    min="0"
                    placeholder="Enter initial points"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all outline-none"
                  />
                </div>
              </div>

              {/* Modal Footer */}
              <div className="mt-8 flex space-x-3">
                <button
                  type="button"
                  className="flex-1 bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-all"
                >
                  <i className="fas fa-times mr-2"></i>Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-purple-600 to-purple-800 text-white px-6 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-purple-900 transition-all shadow-lg transform hover:scale-105"
                >
                  <i className="fas fa-plus-circle mr-2"></i>Add Team
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Modal;
