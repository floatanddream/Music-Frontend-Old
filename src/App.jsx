import { useState } from 'react'

import { HashRouter as Router, Routes, Route } from "react-router-dom";
import './App.css'
import Background from './Background/Backgound'
import MainPages from './MainPages/MainPages'
import { AlertProvider } from './WebMisc/AlertProvider'
import { UserProvider } from './WebMisc/UserProvider'
import UserInfoModal from './MainPages/UserCenter/UserInfoModal';
import HomePage from './MainPages/HomePages/HomePage';
import { PlayerProvider } from './WebMisc/PlayerProvider';
import SearchResultsPage from './MainPages/SearchPage/SearchResultsPage';
import MyFavoriteSongs from './MainPages/My-Love/MyFavoriteSongs';
import PlaylistPage from './MainPages/Playlist/PlaylistPage';
import { Dialog } from '@mui/material';
import { DialogProvider } from './WebMisc/DialogProvider';
import MyPlayHistory from './MainPages/songHistory/MyPlayHistory';
import PlaylistEdit from './MainPages/Playlist/PlaylistEdit';
import ArtistPage from './MainPages/ArtistPage/ArtistPage';
import AlbumDetailPage from './MainPages/AlbumPage/AlbumDetailPage';
import UserProfilePage from './MainPages/UserCenter/UserProfilePage';
import { PlayerPageProvider } from './WebMisc/PlayerPageProvider';
import UserProfileEdit from './MainPages/UserCenter/UserProfileEdit';
import SongCommentsPage from './MainPages/Song/SongCommentsPage';


const PlayerPage = () => {
  return (
    <div style={{ color: "#fff", textAlign: "center", padding: "50px" }}>
      <h1>播放器页面</h1>
      {/* 添加播放器页面逻辑 */}
    </div>
  );
};


function App() {
  const [isOpenUserInfoModal, setIsOpenUserInfoModal] = useState(true);

  return (
    <>
      <AlertProvider>
        <UserProvider>
          <PlayerProvider>
            <DialogProvider>
            <PlayerPageProvider>
              {/* 背景模块 */}
              <Background />
              <Router>
                <Routes>
                  {/* MainPages 作为外壳组件 */}
                  <Route path="/" element={<MainPages />}>
                    {/* 子路由 */}
                    <Route index element={<HomePage />} />
                    <Route path="my-love" element={<MyFavoriteSongs />} />
                    <Route path="search" element={<SearchResultsPage />} />
                    <Route path="playlist" element={<PlaylistPage />} />
                    <Route path="playlist/edit" element={<PlaylistEdit />} />
                    <Route path="history" element={<MyPlayHistory />} />
                    <Route path="artist" element={<ArtistPage />} />
                    <Route path="album" element={<AlbumDetailPage />} />
                    <Route path="userprofile" element={<UserProfilePage />} />
                    <Route path="userprofile/edit" element={<UserProfileEdit />} />
                    <Route path="song" element={<SongCommentsPage />} />
                  </Route>

                  {/* 播放器页面（独立路由） */}
                  {/* <Route path="/player" element={<PlayerPage />} /> */}
                </Routes>
              </Router>
              </PlayerPageProvider>
            </DialogProvider>
          </PlayerProvider>
        </UserProvider>
      </AlertProvider>
    </>
  );
}

export default App;
