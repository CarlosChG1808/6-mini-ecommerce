import { Header } from "@/components/header/header";
import { Outlet } from "react-router-dom";

export const StoreLayout = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Outlet />
    </div>
  );
};