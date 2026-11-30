import { Outlet } from "react-router-dom";

import { ParentProvider } from "../context/parent-provider";

const ParentProviderLayout = () => {
  return (
    <ParentProvider>
      <Outlet />
    </ParentProvider>
  );
};

export default ParentProviderLayout;