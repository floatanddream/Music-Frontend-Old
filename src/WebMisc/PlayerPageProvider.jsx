import React, { createContext, useContext, useState } from "react";

// 创建 Context
const PlayerPageContext = createContext();

// Provider 组件
export const PlayerPageProvider = ({ children }) => {
  const [isPlayerPageOpen, setIsPlayerPageOpen] = useState(false);

  return (
    <PlayerPageContext.Provider value={{ isPlayerPageOpen, 
    setIsPlayerPageOpen }}>
      {children}
    </PlayerPageContext.Provider>
  );
};

// 自定义 Hook，方便使用 Context
export const usePlayerPage = () => {
  const context = useContext(PlayerPageContext);
  if (!context) {
    throw new Error("usePlayerPage must be used within a PlayerPageProvider");
  }
  return context;
};
