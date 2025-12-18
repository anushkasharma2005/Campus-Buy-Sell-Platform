import React from "react";
import TopBar from "./navbar/Topbar.jsx";
import NavMain from "./navbar/NavMain.jsx";

const MainLayout = ({ children , user}) => {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      {/* TopBar */}
      <div style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000, height: "60px" , backgroundColor: "pink"}}>
        <TopBar/>
      </div>

      {/* Main Content Area */}
      <div style={{ display: "flex", flex: 1, marginTop: "60px" , backgroundColor: "transparent" }}>
        {/* Sidebar */}
        <div style={{ width: "250px", position: "fixed", top: "60px", bottom: 0, overflowY: "auto" , borderRight: "1px solid #e0e0e0", overflowX: "hidden"}}>
          <NavMain user={user} />
        </div>

        {/* Content */}
        <div style={{ marginLeft: "250px", flex: 1, padding: "20px", overflowY: "auto" }}>
          {children}
        </div>
      </div>
    </div>
  );
};

export default MainLayout;