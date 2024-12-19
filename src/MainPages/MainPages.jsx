import { useUser } from "../WebMisc/UserProvider";
import NavBar from "./NavBar";
import "./MainPages.css";
import { Outlet, Link } from "react-router-dom"; // 引入 Outlet
import { useState } from "react";
import PlayerBar from "./PlayerBar";
import SideBar from "./SideBar";



function MainPages() {
  const [isPlayerVisible, setIsPlayerVisible] = useState(false); // 控制播放器页面可见性

  const openPlayerPage = () => setIsPlayerVisible(true); // 打开播放器页面
  const closePlayerPage = () => setIsPlayerVisible(false); // 关闭播放器页面

  return (
    <div
      id="Container"
      style={{
        overflow: "hidden", // 禁止滚动
        position: "relative",
      }}
    >
      {/* 音乐主页面 */}
      <div
        id="MusicPage"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          transform: isPlayerVisible ? "translateY(-100%)" : "translateY(0)", // 控制滑动
          transition: "transform 0.5s ease", // 添加滑动过渡动画
        }}
      >
        {/* 导航栏 */}
        <NavBar />
        <div id="MainContent">
          {/* 侧边栏 */}
          <SideBar />

          {/* 主体内容 */}
          <section id="Content">
            <Outlet /> {/* 动态加载内容 */}
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
          </section>
        </div>
        {/* 播放条 */}
        <PlayerBar openPlayerPage={openPlayerPage} />
      </div>

      {/* 播放器页面 */}
      <div
        id="PlayerPage"
        style={{
          position: "absolute",
          top: "100%", // 初始位置在屏幕下方
          left: 0,
          width: "100%",
          height: "100%",
          transform: isPlayerVisible ? "translateY(-100%)" : "translateY(0)", // 滑入动画
          transition: "transform 0.5s ease", // 添加滑动过渡动画
          // backgroundColor: "#000",
          color: "#fff",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div>
          
          <button
            onClick={closePlayerPage}
            style={{
              marginTop: "20px",
              padding: "10px 20px",
              backgroundColor: "#ff4757",
              color: "#fff",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            返回主页面
          </button>
        </div>
      </div>
    </div>
  );
}

export default MainPages;
