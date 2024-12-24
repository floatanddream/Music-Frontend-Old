import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { Settings } from './Setting';
import { useAlert } from './AlertProvider';
import axios from 'axios';
import { useUser } from './UserProvider';
const PlayerContext = createContext();





// 数据请求函数
const fetchSongDetails = async (songId, showAlert) => {
  try {
    const songResponse = await axios.get(`http://${Settings.Server_Host}:7777/api/songs/${songId}`);
    const urlResponse = await axios.get(`http://${Settings.Server_Host}:7777/api/songs/urlTest/${songId}`);

    if (!songResponse || songResponse.status !== 200) throw new Error(`歌曲信息请求失败: ${songResponse.status}`);
    if (!urlResponse || urlResponse.status !== 200) throw new Error(`歌曲 URL 请求失败: ${urlResponse.status}`);


    const songData = songResponse.data.data[0]; // 获取歌曲信息数组的第一个元素
    return {
      songName: songData.title,  // 歌曲标题
      artistName: songData.artist,  // 歌手名称
      coverUrl: songData.picFilename ? `http://${Settings.Server_Host}:9000/songpicture/Songs-Pic-x1024/${songData.picFilename}` : '',  // 歌曲封面URL，若无则为空
      songUrl: urlResponse.data.data.songUrl || '',  // 歌曲链接，若无则为空
      duration: songData.duration,  // 歌曲时长
      artists: songData.artists,  // 歌手信息
    };
  } catch (e) {
    showAlert('error', `获取歌曲失败! ${e.message}`);
    return null;
  }
};

// 播放器的 Provider
export const PlayerProvider = ({ children }) => {
  
  const {addSongToHistory} = useUser();
  const { showAlert } = useAlert();
  const [playlistDetails, setPlaylistDetails] = useState([]);
  const [state, setState] = useState({
    duration:null,
    currentSongId: null,
    songUrl: null,
    songName: null,
    artistName: null,
    coverUrl: null,
    progress: 0,
    playlist: [],
    originalPlaylist: [], // 原始播放列表
    isPlaying: false,
    isFirstPlay: true,
    volume: 0.3,
    playMode: 'order', // 播放模式
    artists: [],
    currentTime:0,
  });

  const audioRef = useRef(null);


  // 监听 playlist 的变化
  useEffect(() => {
    if (state.playlist.length > 0) {
      fetchSongDetailsNoUrl(state.playlist);
    } else {
      setPlaylistDetails([]);
    }
  }, [state.playlist]);

  // 获取歌曲详情的方法
const fetchSongDetailsNoUrl = async (ids) => {
  try {
    // console.log(ids);
    
    const response = await axios.get(`http://${Settings.Server_Host}:7777/api/songs/${ids.join(",")}`);

    if (response.status === 200 && response.data.success) {
      setPlaylistDetails(response.data.data); // 设置详细数据
    } else {
      console.error("Failed to fetch song details:", response.data.errorMsg);
    }
  } catch (error) {
    console.error("Error fetching song details:", error);
  }
};

const deleteSong = (songId) => {
  const newPlaylist = state.playlist.filter((id) => id !== songId); // 生成新数组
  // console.log("New playlist:", newPlaylist); // 打印调试
  setPlaylist(newPlaylist); // 更新状态
};




  // 插入到下一首
  const insertNext = (songId) => {
    showAlert('info',"已插入到下一首")
    setState((prevState) => {
      const currentIndex = prevState.playlist.indexOf(prevState.currentSongId);
      if (currentIndex === -1) {
        // 如果当前没有正在播放的歌曲，则直接将歌曲添加到播放列表末尾
        return {
          ...prevState,
          playlist: [...prevState.playlist, songId],
        };
      }

      // 在当前歌曲后插入新歌曲
      const newPlaylist = [...prevState.playlist];
      newPlaylist.splice(currentIndex + 1, 0, songId);

      return {
        ...prevState,
        playlist: newPlaylist,
      };
    });
  };





  // 切换播放模式
  const togglePlayMode = () => {
    setState((prevState) => {
      const nextMode = (() => {
        switch (prevState.playMode) {
          case 'order':
            showAlert('info', '切换为随机播放');
            return 'shuffle';
          case 'shuffle':
            showAlert('info', '切换为列表循环播放');
            return 'repeat';
          case 'repeat':
            showAlert('info', '切换为单曲循环播放');
            return 'repeatOne';
          default:
            showAlert('info', '切换为顺序播放');
            return 'order';
        }
      })();

      if (nextMode === 'shuffle') {
        // 保存原始播放列表并随机化当前播放列表
        const shuffled = [...prevState.playlist].sort(() => Math.random() - 0.5);
        return { ...prevState, playMode: nextMode, originalPlaylist: prevState.playlist, playlist: shuffled };
      } else if (prevState.playMode === 'shuffle') {
        // 恢复到原始播放列表
        return { ...prevState, playMode: nextMode, playlist: prevState.originalPlaylist, originalPlaylist: [] };
      } else {
        return { ...prevState, playMode: nextMode };
      }
    });
  };

  // 设置音量
  const setVolume = (volume) => {
    if (audioRef.current) audioRef.current.volume = volume;
    setState((prevState) => ({ ...prevState, volume }));
  };

  const setFirstPlay = (isFirstPlay) => setState((prevState) => ({ ...prevState, isFirstPlay }));

  const resume = () => {
    if (audioRef.current && audioRef.current.paused) {
      audioRef.current.play();
      setState((prevState) => ({ ...prevState, isPlaying: true }));
    }
  };

  const play = async (songId) => {
    addSongToHistory(songId);
    if (state.currentSongId === songId && audioRef.current && audioRef.current.paused) {
      audioRef.current.play();
      setState((prevState) => ({ ...prevState, isPlaying: true }));
      return;
    }

    try {
      const songDetails = await fetchSongDetails(songId, showAlert);
      
      if (!songDetails) return;

      setState((prevState) => ({
        ...prevState,
        currentSongId: songId,
        songUrl: songDetails.songUrl,
        songName: songDetails.songName,
        artistName: songDetails.artistName,
        coverUrl: songDetails.coverUrl,
        isPlaying: true,
        duration:songDetails.duration,
        artists: songDetails.artists,
      }));
      

      if (audioRef.current) {
        audioRef.current.src = songDetails.songUrl;
        audioRef.current.play();
      }
    } catch (e) {
      showAlert('error', `播放失败! ${e.message}`);
    }
  };

  const pause = () => {
    if (audioRef.current) audioRef.current.pause();
    setState((prevState) => ({ ...prevState, isPlaying: false }));
  };

  const next = () => {
    const currentIndex = state.playlist.indexOf(state.currentSongId);
    const nextSongId = state.playlist[currentIndex + 1];
    if (nextSongId) play(nextSongId);
  };

  const previous = () => {
    const currentIndex = state.playlist.indexOf(state.currentSongId);
    const prevSongId = state.playlist[currentIndex - 1];
    if (prevSongId) play(prevSongId);
  };

  const setProgress = (progress) => {
    if (audioRef.current) audioRef.current.currentTime = progress * audioRef.current.duration;
    setState((prevState) => ({ ...prevState, progress }));
  };

  const setTime = (time) => {
    if (audioRef.current) audioRef.current.currentTime = time;
    setState((prevState) => ({ ...prevState, currentTime: time }));
  }

  const addToPlaylist = (songId) => {
    showAlert("info",`已添加到播放列表`);
    setState((prevState) => ({ ...prevState, playlist: [...prevState.playlist, songId] }))
  };

  const addIdsToPlaylist = (ids) => {
    if (!Array.isArray(ids)) {
      showAlert("error", "无效的输入，请传入一个数组");
      return;
    }
  
    // 确保不会添加重复的 ID
    setState((prevState) => {
      const uniqueIds = ids.filter((id) => !prevState.playlist.includes(id));
      if (uniqueIds.length > 0) {
        showAlert("info", `已添加 ${uniqueIds.length} 首歌曲到播放列表`);
        return { ...prevState, playlist: [...prevState.playlist, ...uniqueIds] };
      } else {
        showAlert("info", "所有歌曲已在播放列表中");
        return prevState; // 如果没有新歌曲需要添加，状态保持不变
      }
    });
  };

  const removeFromPlaylist = (songId) =>
    setState((prevState) => ({ ...prevState, playlist: prevState.playlist.filter((id) => id !== songId) }));

  const clearPlaylist = () => setState((prevState) => ({ ...prevState, playlist: [] }));

  const setPlaylist = (playlist) => setState((prevState) => ({ ...prevState, playlist }));

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const progress = audioRef.current.currentTime / audioRef.current.duration;
      setState((prevState) => ({ ...prevState, progress, currentTime: audioRef.current.currentTime }));
    }
  };

  const handleEnded = () => {
    if (state.playMode === 'repeatOne') {
      audioRef.current.currentTime = 0;
      audioRef.current.play();
    } else {
      next();
    }
  };

  return (
    <PlayerContext.Provider
      value={{
        state,
        play,
        pause,
        next,
        previous,
        setProgress,
        addToPlaylist,
        removeFromPlaylist,
        clearPlaylist,
        setPlaylist,
        setVolume,
        resume,
        setFirstPlay,
        togglePlayMode,
        insertNext,
        deleteSong,
        playlistDetails,
        addIdsToPlaylist,
        setTime,
      }}
    >
      {children}
      <audio ref={audioRef} onTimeUpdate={handleTimeUpdate} onEnded={handleEnded}  style={{ display: 'none' }} />
    </PlayerContext.Provider>
  );
};

export const usePlayer = () => {
  const context = useContext(PlayerContext);
  if (!context) throw new Error('usePlayer must be used within a PlayerProvider');
  return context;
};
