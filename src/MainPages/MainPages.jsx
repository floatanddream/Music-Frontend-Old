import { useUser } from "../WebMisc/UserProvider";
import NavBar from "./NavBar";
import "./MainPages.css";
import { Outlet,Link } from "react-router-dom"; // 引入 Outlet
import { useState } from "react";
import PlayerBar from "./PlayerBar";
import SideBar from "./SideBar";



function MainPages() {
  return (
    <div id="Container">
      {/* 导航栏 */}
      <NavBar />
      <div id="MainContent">
        {/* 侧边栏 */}
        <SideBar />
        
        {/* 主体内容 */}
        <section id="Content">
          <Outlet /> {/* 动态加载内容 */}
        <br></br>
        <br></br>
        <br></br>
        <br></br>
        <br></br>
        <br></br>
        </section>
      </div>
      {/* 播放器 */}
    <PlayerBar />
      
    </div>
  );
}

export default MainPages;
