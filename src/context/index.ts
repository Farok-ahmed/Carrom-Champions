import { createContext, type Dispatch, type SetStateAction } from "react";

interface TeamContextType {
  team: unknown;
  setTeam: Dispatch<SetStateAction<unknown>>;
}

interface LeaderBoardContextType {
  leaderboard: unknown;
  setLeaderboard: Dispatch<SetStateAction<unknown>>;
}

const TeamContext = createContext<TeamContextType | null>(null);
const LeaderBoardContext = createContext<LeaderBoardContextType | null>(null);

export { TeamContext, LeaderBoardContext };