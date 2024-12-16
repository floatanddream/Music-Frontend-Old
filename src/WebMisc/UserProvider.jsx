import React, { createContext, useContext, useState, useEffect } from "react";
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
  const [songHistory, setSongHistory] = useState([]); // 播放历史
  const [user, setUser] = useState(null); // 用户信息状态
  const [userRecommend, setUserRecommend] = useState(null); // 用户推荐歌曲
  const { showAlert } = useAlert();

  // 初始化用户状态
  useEffect(() => {
    const loggedInUser = localStorage.getItem("user");
    if (loggedInUser) {
      setUser(JSON.parse(loggedInUser));
    }
    
  }, []);

 

  // 初始化其他状态以及历史
  useEffect(() => {
    if (user) {
      const uniqueLikes = Array.from(new Set(user.likedSongs.map((element) => element.songId)));
      setUserLikes(uniqueLikes);

      const uniqueCreatedPlaylists = Array.from(
        new Set(user.createdPlaylists.map((element) => element.playlistId))
      );
      setUserCreatedPlaylists(uniqueCreatedPlaylists);

      const uniqueFavoritedPlaylists = Array.from(
        new Set(user.favoritedPlaylists.map((element) => element.playlistId))
      );
      setUserFavoritedPlaylists(uniqueFavoritedPlaylists);
    }
    const storedHistory = localStorage.getItem("songHistory");
    if (storedHistory) {
      setSongHistory(JSON.parse(storedHistory)); // 加载存储的播放历史
    }
  }, [user]);

   //写入历史到localStorage
   useEffect(() => {
    if (songHistory.length > 0) {
      localStorage.setItem("songHistory", JSON.stringify(songHistory));
    }
  },[songHistory]);

  useEffect(() => {
    fetchUserRecommend();
  }, []);

  const fetchUserRecommend = async () => {
    try {
      const token = localStorage.getItem("authToken");

      const response = await axios.get(
        `http://${Settings.Server_Host}:7777/api/songs/recommend`,
        {
          withCredentials: true,
          headers: {
            Authorization: `${token}`,
          },
        }
      );

      const result = response.data;
      if (result.success) {
        const userData = result.data;
        setUserRecommend(userData);
      } else {
        showAlert("error", "获取用户推荐失败: " + result.errorMsg);
      }
    } catch (error) {
      showAlert("error", "获取用户推荐失败: " + error.message);
    }
  };

  const updateUser = async () => {
    try {
      const response = await axios.get(
        `http://${Settings.Server_Host}:7777/api/users/getinfo/${user.userInfo.userId}`,
        { withCredentials: true }
      );
      const result = response.data;
      if (result.success) {
        const userData = result.data;
        setUser(userData);
        localStorage.setItem("user", JSON.stringify(userData));
      } else {
        showAlert("error", "获取用户信息失败" + result.errorMsg);
      }
    } catch (error) {
      showAlert("error", "获取用户信息失败" + error.message);
    }
  };

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  const isLoggedIn = () => {
    return user !== null;
  };

  const likeSong = async (songId) => {
    try {
      const response = await fetch(
        `http://${Settings.Server_Host}:7777/api/songs/like/${songId}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `${localStorage.getItem("authToken")}`,
          },
        }
      );
      const result = await response.json();
      if (result.success) {
        showAlert("success", "喜欢歌曲成功");
      } else {
        showAlert("error", "喜欢歌曲失败" + result.errorMsg);
      }
      updateUser();
    } catch (error) {
      showAlert("error", "喜欢歌曲失败");
    }
  };

  const unlikeSong = async (songId) => {
    try {
      const response = await fetch(
        `http://${Settings.Server_Host}:7777/api/songs/unlike/${songId}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `${localStorage.getItem("authToken")}`,
          },
        }
      );
      const result = await response.json();
      if (result.success) {
        showAlert("success", "取消喜欢成功");
        updateUser();
      } else {
        showAlert("error", "取消喜欢失败" + result.errorMsg);
      }
    } catch (error) {
      showAlert("error", "取消喜欢失败");
    }
  };

  const addSongToHistory = (songId) => {
    // console.log("添加播放历史: ", songId);
    setSongHistory((prevHistory) => {
      // 移除重复的 id
      const filteredHistory = prevHistory.filter((id) => id !== songId);
  
      // 将新 id 添加到头部，并限制历史记录最多 100 个 id
      const newHistory = [songId, ...filteredHistory];
      return newHistory.slice(0, 100); // 保持最多 100 条记录
    });
  };
  
  

  const removeSongFromHistory = (songId) => {
    setSongHistory((prevHistory) => prevHistory.filter((id) => id !== songId));
  };

  const clearSongHistory = () => {
    setSongHistory([]);
  };

  return (
    <UserContext.Provider
      value={{
        user,
        login,
        logout,
        isLoggedIn,
        updateUser,
        userLikes,
        userfavoritedPlaylists,
        userCreatedPlaylists,
        likeSong,
        unlikeSong,
        userRecommend,
        fetchUserRecommend,
        songHistory,
        addSongToHistory,
        removeSongFromHistory,
        clearSongHistory,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
