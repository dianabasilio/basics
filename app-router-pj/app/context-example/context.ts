import { createContext } from "react";
import { User } from "./index";

const DashboardContext = createContext<User | null>(null);
export default DashboardContext;
