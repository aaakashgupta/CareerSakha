
import React from "react";
import { Outlet } from "react-router-dom";

import MyNavbar from "../../components/shared/MyNavbar";
import Footer from "../../components/shared/Footer";

function AppLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">

      {/* Website Navigation */}
      <MyNavbar />

      {/* Main Page Content */}
      <main className="w-full flex-1">
        <Outlet />
      </main>

      {/* Website Footer */}
      <Footer />

    </div>
  );
}

export default AppLayout;
