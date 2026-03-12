import React from "react";
import { useLineup } from "./hooks/useLineup";
import LineupView from "./LineupView";


export default function MyLineupConfig() {
  const { activeTab, setActiveTab, isLoading, statistics, lineups, stats } = useLineup();


  return (
    <LineupView
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      // LineupUserData={userData}
      lineups={lineups}
      stats={stats}
      isLoading={isLoading}
      statistics={statistics}
    />
  );
}
