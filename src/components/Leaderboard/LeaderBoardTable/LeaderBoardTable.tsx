const LeaderBoardTable = () => {
  return (
    <>
      <section>
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-purple-600 to-purple-800 px-6 py-4">
            <h2 className="text-2xl font-bold text-white">
              <i className="fas fa-list-ol mr-2" />
              Full Leaderboard
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b-2 border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Rank
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Player
                  </th>
                  <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Points
                  </th>
                  <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Matches
                  </th>
                  <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Wins
                  </th>
                  <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Win Rate
                  </th>
                  <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Streak
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {/* Rank 4 */}
                <tr className="hover:bg-purple-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center justify-center w-10 h-10 bg-purple-100 text-purple-600 font-bold rounded-full">
                      4
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <img
                        src="https://ui-avatars.com/api/?name=Priya+Sharma&size=40&background=8B5CF6&color=fff"
                        alt="Player"
                        className="w-10 h-10 rounded-full"
                      />
                      <div>
                        <p className="font-semibold text-gray-800">
                          Priya Sharma
                        </p>
                        <p className="text-sm text-gray-500">@priya_s</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="text-lg font-bold text-purple-600">
                      1,950
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center text-gray-700">82</td>
                  <td className="px-6 py-4 text-center text-gray-700">68</td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                      83%
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex items-center text-orange-600 font-semibold">
                      <i className="fas fa-fire mr-1" /> 12
                    </span>
                  </td>
                </tr>
                {/* Rank 5 */}
                <tr className="hover:bg-purple-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center justify-center w-10 h-10 bg-purple-100 text-purple-600 font-bold rounded-full">
                      5
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <img
                        src="https://ui-avatars.com/api/?name=David+Lee&size=40&background=3B82F6&color=fff"
                        alt="Player"
                        className="w-10 h-10 rounded-full"
                      />
                      <div>
                        <p className="font-semibold text-gray-800">David Lee</p>
                        <p className="text-sm text-gray-500">@davidlee</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="text-lg font-bold text-purple-600">
                      1,820
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center text-gray-700">76</td>
                  <td className="px-6 py-4 text-center text-gray-700">59</td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                      78%
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex items-center text-orange-600 font-semibold">
                      <i className="fas fa-fire mr-1" /> 8
                    </span>
                  </td>
                </tr>
                {/* Rank 6 */}
                <tr className="hover:bg-purple-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center justify-center w-10 h-10 bg-gray-100 text-gray-600 font-bold rounded-full">
                      6
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <img
                        src="https://ui-avatars.com/api/?name=Anita+Patel&size=40&background=EC4899&color=fff"
                        alt="Player"
                        className="w-10 h-10 rounded-full"
                      />
                      <div>
                        <p className="font-semibold text-gray-800">
                          Anita Patel
                        </p>
                        <p className="text-sm text-gray-500">@anitap</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="text-lg font-bold text-purple-600">
                      1,650
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center text-gray-700">71</td>
                  <td className="px-6 py-4 text-center text-gray-700">52</td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800">
                      73%
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex items-center text-orange-600 font-semibold">
                      <i className="fas fa-fire mr-1" /> 5
                    </span>
                  </td>
                </tr>
                {/* Rank 7 */}
                <tr className="hover:bg-purple-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center justify-center w-10 h-10 bg-gray-100 text-gray-600 font-bold rounded-full">
                      7
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <img
                        src="https://ui-avatars.com/api/?name=James+Wilson&size=40&background=10B981&color=fff"
                        alt="Player"
                        className="w-10 h-10 rounded-full"
                      />
                      <div>
                        <p className="font-semibold text-gray-800">
                          James Wilson
                        </p>
                        <p className="text-sm text-gray-500">@jwilson</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="text-lg font-bold text-purple-600">
                      1,540
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center text-gray-700">68</td>
                  <td className="px-6 py-4 text-center text-gray-700">48</td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800">
                      71%
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex items-center text-gray-600 font-semibold">
                      <i className="fas fa-minus mr-1" /> 0
                    </span>
                  </td>
                </tr>
                {/* Rank 8 */}
                <tr className="hover:bg-purple-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center justify-center w-10 h-10 bg-gray-100 text-gray-600 font-bold rounded-full">
                      8
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <img
                        src="https://ui-avatars.com/api/?name=Fatima+Khan&size=40&background=F59E0B&color=fff"
                        alt="Player"
                        className="w-10 h-10 rounded-full"
                      />
                      <div>
                        <p className="font-semibold text-gray-800">
                          Fatima Khan
                        </p>
                        <p className="text-sm text-gray-500">@fatima_k</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="text-lg font-bold text-purple-600">
                      1,420
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center text-gray-700">64</td>
                  <td className="px-6 py-4 text-center text-gray-700">44</td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800">
                      69%
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex items-center text-orange-600 font-semibold">
                      <i className="fas fa-fire mr-1" /> 3
                    </span>
                  </td>
                </tr>
                {/* Rank 9 */}
                <tr className="hover:bg-purple-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center justify-center w-10 h-10 bg-gray-100 text-gray-600 font-bold rounded-full">
                      9
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <img
                        src="https://ui-avatars.com/api/?name=Alex+Brown&size=40&background=6366F1&color=fff"
                        alt="Player"
                        className="w-10 h-10 rounded-full"
                      />
                      <div>
                        <p className="font-semibold text-gray-800">
                          Alex Brown
                        </p>
                        <p className="text-sm text-gray-500">@alexb</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="text-lg font-bold text-purple-600">
                      1,310
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center text-gray-700">59</td>
                  <td className="px-6 py-4 text-center text-gray-700">39</td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800">
                      66%
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex items-center text-orange-600 font-semibold">
                      <i className="fas fa-fire mr-1" /> 7
                    </span>
                  </td>
                </tr>
                {/* Rank 10 */}
                <tr className="hover:bg-purple-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center justify-center w-10 h-10 bg-gray-100 text-gray-600 font-bold rounded-full">
                      10
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <img
                        src="https://ui-avatars.com/api/?name=Mei+Zhang&size=40&background=EF4444&color=fff"
                        alt="Player"
                        className="w-10 h-10 rounded-full"
                      />
                      <div>
                        <p className="font-semibold text-gray-800">Mei Zhang</p>
                        <p className="text-sm text-gray-500">@meizhang</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="text-lg font-bold text-purple-600">
                      1,240
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center text-gray-700">56</td>
                  <td className="px-6 py-4 text-center text-gray-700">36</td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800">
                      64%
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex items-center text-orange-600 font-semibold">
                      <i className="fas fa-fire mr-1" /> 4
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
};

export default LeaderBoardTable;
