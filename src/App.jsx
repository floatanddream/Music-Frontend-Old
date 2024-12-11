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
        <PlayerProvider>
          <UserProvider>
            {/* 背景模块 */}
            <Background></Background>
            <Router>
              <Routes>
                {/* MainPages 作为外壳组件 */}
                <Route path="/" element={<MainPages />}>
                  {/* 子路由 */}
                  <Route index element={<HomePage />} />
                  {/* <Route path="popular" element={<PopularPage />} /> */}
                  <Route path="my-love" element={<MyFavoriteSongs />} />
                  <Route
                    path="/search"
                    element={<SearchResultsPage />}
                  />
                </Route>
              </Routes>
            </Router>


            {/* <UserInfoModal isOpen={isOpenUserInfoModal} onClose={() => { setIsOpenUserInfoModal(false) }} userId={209} /> */}



          </UserProvider>
        </PlayerProvider>
      </AlertProvider>



    </>
  )
}

export default App
