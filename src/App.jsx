import { useState } from 'react'

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css'
import Background from './Background/Backgound'
import MainPages from './MainPages/MainPages'
import { AlertProvider } from './WebMisc/AlertProvider'
import { UserProvider } from './WebMisc/UserProvider'
import UserInfoModal from './MainPages/UserCenter/UserInfoModal';
function App() {

  const [isOpenUserInfoModal, setIsOpenUserInfoModal] = useState(true)
  return (
    <>
    <AlertProvider>
      <UserProvider>

        <Background></Background>
        <MainPages></MainPages>
        <Router>
          <Routes>
            
            <Route path="/user" element={<UserInfoModal isOpen={isOpenUserInfoModal} onClose={() => {setIsOpenUserInfoModal(false)}} />} />
          </Routes>
        </Router>


      </UserProvider>
    </AlertProvider>
      {/* 背景模块 */}

    </>
  )
}

export default App
