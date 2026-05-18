import { useContext } from "react";

import DashboardContext from "./context";

interface Props {}

export function Sidebar({}: Props) {
  const user = useContext(DashboardContext);
  return (
    <aside>
      <p>Sidebar — {user?.name}</p>
    </aside>
  );
}

export function Profile({}: Props) {
  const user = useContext(DashboardContext);
  return (
    <section>
      <p>Profile — {user?.name}</p>
      <p>Subscribed: {user?.isSubscribed ? "Yes" : "No"}</p>
    </section>
  );
}
