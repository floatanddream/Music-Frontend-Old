import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { Settings } from './Setting';

// 播放器状态接口
const PlayerContext = createContext();

// 数据请求函数
const fetchSongDetails = async (songId) => {
  const songResponse = await fetch(`http://${Settings.Server_Host}:7777/api/songs/${songId}`);
  const songData = await songResponse.json();
  const urlResponse = await fetch(`http://${Settings.Server_Host}:7777/api/songs/urlTest/${songId}`);
  const urlData = await urlResponse.json();

  return {
    songName: songData.data.title,
    artistName: songData.data.artist,
    coverUrl: `http://${Settings.Server_Host}:9000/songpicture/Songs-Pic-x1024/${songData.data.picFilename}`,
    songUrl: urlData.data.songUrl || '',
    duration: songData.data.duration,
  };
};

// 播放器的 Provider
export const PlayerProvider = ({ children }) => {
    const [state, setState] = useState({
        currentSongId: null,
        songUrl: null,
        songName: null,
        artistName: null,
        coverUrl: null,
        progress: 0,
        playlist: [],
        isPlaying: false,
        volume: 1, // 新增：音量状态
      });

  const audioRef = useRef(null); // 音频引用


  // 设置音量
const setVolume = (volume) => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
    setState((prevState) => ({ ...prevState, volume }));
  };

  // 播放当前歌曲
  const play = async (songId) => {
    const songDetails = await fetchSongDetails(songId);
    setState((prevState) => ({
      ...prevState,
      currentSongId: songId,
      songUrl: songDetails.songUrl,
      songName: songDetails.songName,
      artistName: songDetails.artistName,
      coverUrl: songDetails.coverUrl,
      isPlaying: true,
    }));

    // 设置音频源并播放
    if (audioRef.current) {
      audioRef.current.src = songDetails.songUrl;
      audioRef.current.play();
    }
  };

  // 暂停当前歌曲
  const pause = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setState((prevState) => ({ ...prevState, isPlaying: false }));
  };

  // 下一首
  const next = () => {
    const currentIndex = state.playlist.indexOf(state.currentSongId);
    const nextSongId = state.playlist[currentIndex + 1];
    if (nextSongId) {
      play(nextSongId);
    }
  };

  // 上一首
  const previous = () => {
    const currentIndex = state.playlist.indexOf(state.currentSongId);
    const prevSongId = state.playlist[currentIndex - 1];
    if (prevSongId) {
      play(prevSongId);
    }
  };

  // 设置播放进度
  const setProgress = (progress) => {
    if (audioRef.current) {
      audioRef.current.currentTime = progress * audioRef.current.duration;
    }
    setState((prevState) => ({ ...prevState, progress }));
  };

  // 添加歌曲到播放列表
  const addToPlaylist = (songId) => {
    setState((prevState) => ({
      ...prevState,
      playlist: [...prevState.playlist, songId],
    }));
  };

  // 从播放列表中删除歌曲
  const removeFromPlaylist = (songId) => {
    setState((prevState) => ({
      ...prevState,
      playlist: prevState.playlist.filter((id) => id !== songId),
    }));
  };

  // 清空播放列表
  const clearPlaylist = () => {
    setState((prevState) => ({ ...prevState, playlist: [] }));
  };

  // 设置播放列表
  const setPlaylist = (playlist) => {
    setState((prevState) => ({ ...prevState, playlist }));
  };

  // 音频时间更新事件
  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const progress = audioRef.current.currentTime / audioRef.current.duration;
      setState((prevState) => ({ ...prevState, progress }));
    }
  };

  // 音频播放结束事件
  const handleEnded = () => {
    next(); // 自动播放下一首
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
    setVolume, // 新增方法
  }}
>
      {children}
      {/* 隐藏的音频元素 */}
      <audio
        ref={audioRef}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        style={{ display: 'none' }}
      />
    </PlayerContext.Provider>
  );
};

// 使用播放器的自定义 Hook
export const usePlayer = () => {
  const context = useContext(PlayerContext);
  if (!context) {
    throw new Error('usePlayer must be used within a PlayerProvider');
  }
  return context;
};
