// UserContext.js
import React, { createContext, useContext, useState,useEffect } from "react";
import { useAlert } from "./AlertProvider";
import { Settings } from "./Setting";
import axios from "axios";
// 创建用户上下文
const UserContext = createContext(null);

// 创建自定义 Hook
export const useUser = () => {
  return useContext(UserContext);
};




// UserProvider 组件
export const UserProvider = ({ children }) => {
  const [userLikes, setUserLikes] = useState([]); // 用户喜欢状态
  const [userCreatedPlaylists, setUserCreatedPlaylists] = useState([]); // 用户创建的歌单
  const [userfavoritedPlaylists, setUserFavoritedPlaylists] = useState([]); // 用户收藏的歌单
  const [user, setUser] = useState(null); // 用户信息状态
  const {showAlert} = useAlert();
  const [userRecommend, setUserRecommend] = useState(null); // 用户推荐歌曲 Song数组对象

  // 获取登录状态
  useEffect(() => {
    const loggedInUser = localStorage.getItem('user');
    if (loggedInUser) {
      setUser(JSON.parse(loggedInUser)); // 用户信息存在则更新
    }
  }, []);

  useEffect(() => {
    if (user) {
        const uniqueLikes = Array.from(new Set(user.likedSongs.map(element => element.songId)));
        setUserLikes(uniqueLikes); // 直接覆盖状态
        const uniqueCreatedPlaylists = Array.from(new Set(user.createdPlaylists.map(element => element.playlistId)));
        setUserCreatedPlaylists(uniqueCreatedPlaylists); // 直接覆盖状态
        const uniqueFavoritedPlaylists = Array.from(new Set(user.favoritedPlaylists.map(element => element.playlistId)));
        setUserFavoritedPlaylists(uniqueFavoritedPlaylists); // 直接覆盖状态
    }
}, [user]);

  useEffect(() => {
    if (user) {
      fetchUserRecommend();
    }
  }, []);

const fetchUserRecommend = async () => {
  try {
    // 从 localStorage 获取 token
    const token = localStorage.getItem('authToken');

    const response = await axios.get(
      `http://${Settings.Server_Host}:7777/api/songs/recommend`,
      {
        withCredentials: true, // 如果需要发送跨域 Cookie
        headers: {
          Authorization: `${token}`, // 在请求头中加入 token
        },
      }
    );

    const result = response.data;
    if (result.success) {
      const userData = result.data;
      setUserRecommend(userData); // 更新用户推荐
    } else {
      showAlert('error', '获取用户推荐失败: ' + result.errorMsg);
    }
  } catch (error) {
    showAlert('error', '获取用户推荐失败: ' + error.message);
  }
};





  const updateUser = async () => {
    try {
    const response = await axios.get(`http://${Settings.Server_Host}:7777/api/users/getinfo/${user.userInfo.userId}`,{withCredentials: true});
    const result = response.data;
    if (result.success) {
      const userData = result.data;
      setUser(userData); // 更新用户信息
      localStorage.setItem('user', JSON.stringify(userData)); // 保存到 localStorage
    } else {
      showAlert('error',"获取用户信息失败"+result.errorMsg);
    }
  }
  catch(error)
  {
    showAlert('error',"获取用户信息失败"+error.message);
  }
  }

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


   // 喜欢歌曲方法
   const likeSong = async (songId) => {
    try {
      const response = await fetch(`http://${Settings.Server_Host}:7777/api/songs/like/${songId}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `${localStorage.getItem("authToken")}`, // 如果有 token，添加到请求头
        },
      });
      const result = await response.json();
      if (result.success) {
        showAlert('success',"喜欢歌曲成功"); // 显示成功信息
      } else {
        showAlert('error',"喜欢歌曲失败"+result.errorMsg); // 显示错误信息
      }
      updateUser();
    } catch (error) {
      showAlert('error',"喜欢歌曲失败");
    }
  };
  //取消喜欢
  const unlikeSong = async (songId) => {
    try {
      const response = await fetch(`http://${Settings.Server_Host}:7777/api/songs/unlike/${songId}`, {
        method: "Delete",
        headers: {
          "Content-Type": "application/json",
          Authorization: `${localStorage.getItem("authToken")}`, // 如果有 token，添加到请求头
        },
      });
      const result = await response.json();
      if (result.success) {


        showAlert('success',"取消喜欢成功"); // 显示成功信息
        updateUser();
      } else {
        console.error("取消喜欢失败:", result.errorMsg);
        showAlert('error',"取消喜欢失败"+result.errorMsg); // 显示错误信息
      }
    } catch (error) {
      showAlert('error',"取消喜欢失败");
    }
  }

  return (
    <UserContext.Provider value={{ user, login, logout,isLoggedIn,updateUser,userLikes,userfavoritedPlaylists,userCreatedPlaylists,likeSong,unlikeSong,
    userRecommend,fetchUserRecommend }}>
      {children}
    </UserContext.Provider>
  );
};