import { useState } from 'react'


import './App.css'
import Background from './Background/Backgound'
import MainPages from './MainPages/MainPages'

function App() {

  return (
    <>
    {/* 背景模块 */}
    <Background></Background> 
    <MainPages/>
    </>
  )
}

export default App
