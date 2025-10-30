import { useState } from "react";
import {TeamContext} from "../context";

const TeamProvider = ({ children }: { children: React.ReactNode }) => {
  const [team, setTeam] = useState<unknown>(null);
  return <TeamContext.Provider value={{ team, setTeam }}>{children}</TeamContext.Provider>;
};

export default TeamProvider;
