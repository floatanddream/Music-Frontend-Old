import { useUser } from "../WebMisc/UserProvider";
import NavBar from "./NavBar";
import "./MainPages.css";
import { Outlet, Link,useLocation } from "react-router-dom"; // 引入 Outlet
import { useState,useEffect, useRef } from "react";
import PlayerBar from "./PlayerBar";
import SideBar from "./SideBar";
import PlayerPage from "./PlayerPage/PlayerPage";
import { usePlayerPage } from "../WebMisc/PlayerPageProvider";



function MainPages() {
  const {isPlayerPageOpen} = usePlayerPage();

  const [viewportHeight, setViewportHeight] = useState(window.innerHeight);

  const ContentPage =useRef(null);
  const { pathname, search } = useLocation(); // 获取路径名和查询参数

  useEffect(() => {
    const updateViewportHeight = () => {
      setViewportHeight(window.innerHeight);
    };

    // 监听窗口大小变化
    window.addEventListener("resize", updateViewportHeight);

    // 清理事件监听器
    return () => {
      window.removeEventListener("resize", updateViewportHeight);
    };
  }, []);

  

  useEffect(() => {
    if (ContentPage.current) {
      ContentPage.current.scrollTo({
        top: 0,
        behavior: "smooth", // 平滑滚动
      }); 
      console.log(pathname)
    }
  }, [pathname,search]);


  return (
    <div
      id="Container"
      style={{
        overflow: "hidden", // 禁止滚动
        position: "relative",
        height: `${viewportHeight}px`, // 使用动态高度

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
          transform: isPlayerPageOpen ? "translateY(-110%)" : "translateY(0)", // 控制滑动
          transition: "transform 0.5s ease", // 添加滑动过渡动画
        }}
      >
        {/* 导航栏 */}
        <NavBar />
        <div id="MainContent">
          {/* 侧边栏 */}
          <SideBar />

          {/* 主体内容 */}
          <section id="Content" ref={ContentPage} className="PageContent" >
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
        <PlayerBar />
      </div>

      {/* 播放器页面 */}
<div
  id="PlayerPage"
  style={{
    height: `${viewportHeight}px`, // 使用动态高度
    position: "absolute",
    top: "100%", // 初始位置在屏幕下方
    left: 0,
    width: "100%",
    transform: isPlayerPageOpen ? "translateY(-100%)" : "translateY(0)", // 滑入动画
    transition: "transform 0.5s ease", // 添加滑动过渡动画
    color: "#fff",
    display: "flex",
    flexDirection: "column", // 保证整体布局按列排列
    justifyContent: "space-between", // 垂直方向分布
    alignItems: "center",
    padding: "20px", // 添加内边距
    boxSizing: "border-box",
    overflow: "hidden", // 防止内容超出容器
  }}
>


  {/* 播放器内容 */}
  <div
    style={{
      flex: 1, // 占据剩余空间
      width: "100%",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    <PlayerPage />
  </div>

</div>
    </div>
  );
}

export default MainPages;
