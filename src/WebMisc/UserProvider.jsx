// UserContext.js
import React, { createContext, useContext, useState,useEffect } from "react";

// 创建用户上下文
const UserContext = createContext(null);

// 创建自定义 Hook
export const useUser = () => {
  return useContext(UserContext);
};

// UserProvider 组件
export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null); // 用户信息状态

  // 获取登录状态
  useEffect(() => {
    const loggedInUser = localStorage.getItem('user');
    if (loggedInUser) {
      setUser(JSON.parse(loggedInUser)); // 用户信息存在则更新
    }
  }, []);

  const login = (userData) => {
    setUser(userData); // 更新用户信息
    localStorage.setItem('user', JSON.stringify(userData)); // 保存到 localStorage
  };

  const logout = () => {
    setUser(null); // 清空用户信息
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };
  // 判断是否已登录
  const isLoggedIn = () => {
    return user !== null; // 如果 user 存在，则表示已登录
  };

  return (
    <UserContext.Provider value={{ user, login, logout,isLoggedIn }}>
      {children}
    </UserContext.Provider>
  );
};