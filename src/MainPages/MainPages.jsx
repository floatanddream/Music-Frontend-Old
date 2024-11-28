import NavBar from "./NavBar";
import "./MainPages.css";
import { Outlet,Link } from "react-router-dom"; // 引入 Outlet
import { useState } from "react";
import "./CSS/SideBar.css"
import { useUser } from "../WebMisc/UserProvider";
import { Settings } from "../WebMisc/Setting";

function SideBar() {
  const { user } = useUser();
  // 模拟歌单数据
  const createdPlaylists = [
    { id: 1, name: "我的流行歌单", cover: "https://via.placeholder.com/40" },
    { id: 2, name: "经典老歌", cover: "https://via.placeholder.com/40" },
  ];

  const collectedPlaylists = [
    { id: 3, name: "收藏的摇滚精选", cover: "https://via.placeholder.com/40" },
    { id: 4, name: "轻音乐合集", cover: "https://via.placeholder.com/40" },
    { id: 4, name: "轻音乐合集", cover: "https://via.placeholder.com/40" },
    { id: 4, name: "轻音乐合集", cover: "https://via.placeholder.com/40" },
    { id: 4, name: "轻音乐合集", cover: "https://via.placeholder.com/40" },
  ];

  // 控制创建的歌单和收藏的歌单展开状态
  const [isCreatedExpanded, setCreatedExpanded] = useState(false);
  const [isCollectedExpanded, setCollectedExpanded] = useState(false);

  return (
    <aside id="SideBar">
      <ul>
        {/* 首页 */}
        <li>
          <Link to="/">首页</Link>
        </li>

        {/* 精选 */}
        <li>
          <Link to="/featured">精选</Link>
        </li>

        {/* 我的 */}
        <li>我的</li>
        <ul className="sub-menu">
          {/* 创建的歌单 */}
          <li
            onClick={() => setCreatedExpanded(!isCreatedExpanded)}
            className="expandable"
          >
            创建的歌单
            <span className={`arrow ${isCreatedExpanded ? "expanded" : ""}`}>
              ▼
            </span>
          </li>
          {isCreatedExpanded && (
            <ul className="playlist">
              {user.createdPlaylists.map((playlist) => (
                <li key={playlist.playlistId} className="playlist-item">
                  <img src={playlist.coverUrl ? `http://${Settings.Server_Host}:9000/playlistpicture/Playlist-Pic-x1024/${playlist.coverUrl}`
                  : "https://via.placeholder.com/40"} alt={playlist.name} />
                  <Link to={`/playlist/${playlist.playlistId}`}>{playlist.name}</Link>
                </li>
              ))}
            </ul>
          )}

          {/* 收藏的歌单 */}
          <li
            onClick={() => setCollectedExpanded(!isCollectedExpanded)}
            className="expandable"
          >
            收藏的歌单
            <span className={`arrow ${isCollectedExpanded ? "expanded" : ""}`}>
              ▼
            </span>
          </li>
          {isCollectedExpanded && (
            <ul className="playlist">
              {user.favoritedPlaylists.map((playlist) => (
                <li key={playlist.playlistId} className="playlist-item">
                  <img src={playlist.coverUrl ? `http://${Settings.Server_Host}:9000/playlistpicture/Playlist-Pic-x1024/${playlist.coverUrl}`
                  : "https://via.placeholder.com/40"} alt={playlist.name} />
                  <Link to={`/playlist/${playlist.playlistId}`}>{playlist.name}</Link>
                </li>
              ))}
            </ul>
          )}
        </ul>
      </ul>
    </aside>
  );
}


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
        </section>
      </div>
    </div>
  );
}

export default MainPages;
