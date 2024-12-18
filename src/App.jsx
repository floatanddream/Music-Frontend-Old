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
function PopularPage() {
  return <h1>热门音乐榜单</h1>;
}

function MyMusicPage() {
  return <h1>我的音乐收藏</h1>;
}


function App() {

  const [isOpenUserInfoModal, setIsOpenUserInfoModal] = useState(true)
  return (
    <>

      <AlertProvider>
      <UserProvider>
        <PlayerProvider>
          
          <DialogProvider>
            {/* 背景模块 */}
            <Background></Background>
            <Router>
              <Routes>
                {/* MainPages 作为外壳组件 */}
                <Route path="/" element={<MainPages />}>
                  {/* 子路由 */}
                  <Route index element={<HomePage />} />
                  {/* 我喜欢的歌曲 */}
                  <Route path="my-love" element={<MyFavoriteSongs />} />
                  {/* 搜索页面 */}
                  <Route
                    path="/search"
                    element={<SearchResultsPage />}
                  />
                  {/* 歌单页面 */}
                  <Route 
                    path='/playlist'
                    element={<PlaylistPage/>}
                  />
                  {/* 歌单编辑 */}
                  <Route
                    path='/playlist/edit'
                    element={<PlaylistEdit/>}
                  />
                  {/* 历史页面 */}
                  <Route path="/history" element={<MyPlayHistory />} />
                  {/* 歌手页面 */}
                  <Route path='/artist' element={<ArtistPage/>} />
                  {/* 专辑页面 */}
                  <Route path='/album' element={<AlbumDetailPage/>} />
                  {/* 用户页面 */}
                  <Route path="/userprofile" element={<UserProfilePage />} />

                </Route>
              </Routes>
            </Router>


            {/* <UserInfoModal isOpen={isOpenUserInfoModal} onClose={() => { setIsOpenUserInfoModal(false) }} userId={209} /> */}


            </DialogProvider>
          
        </PlayerProvider>
        </UserProvider>
      </AlertProvider>



    </>
  )
}

export default App
