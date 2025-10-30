import { useState } from "react";
import { LeaderBoardContext } from "../context";

const LeaderBoardProvider = ({ children }: { children: React.ReactNode }) => {
    const [leaderboard, setLeaderboard] = useState<unknown>(null);
    return <LeaderBoardContext.Provider value={{ leaderboard, setLeaderboard }}>{children}</LeaderBoardContext.Provider>;
}

export default LeaderBoardProvider;