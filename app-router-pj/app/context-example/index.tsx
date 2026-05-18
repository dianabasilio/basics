import React, { useState } from "react";
import Dashboard from "./Dashboard";
import DashboardContext from "./context";

export interface User {
  isSubscribed: boolean;
  name: string;
}

const demo = () => {
  const [user, setUser] = useState<User>({
    isSubscribed: false,
    name: "Santi",
  });

  return (
    <DashboardContext.Provider value={user}>
      <Dashboard user={user} />
    </DashboardContext.Provider>
  );
};
