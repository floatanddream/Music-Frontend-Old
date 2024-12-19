import React, { useState } from "react";
import { Box, Typography, IconButton, Slider, Grid2 } from "@mui/material";
import SkipPreviousIcon from "@mui/icons-material/SkipPrevious";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import SkipNextIcon from "@mui/icons-material/SkipNext";
import RepeatIcon from "@mui/icons-material/Repeat";
import ShuffleIcon from "@mui/icons-material/Shuffle";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import QueueMusicIcon from "@mui/icons-material/QueueMusic";
import { Close, Delete, Pause } from "@mui/icons-material";
import { usePlayerPage } from "../../WebMisc/PlayerPageProvider";
import { usePlayer } from "../../WebMisc/PlayerProvider";
// 左侧面板
const SongControl = () => {
  const {setIsPlayerPageOpen}=usePlayerPage();


  const {
          state: { songName, artistName, coverUrl, isPlaying, progress, playlist, volume, isFirstPlay, playMode, duration, currentSongId,artists },
          play,
          pause,
          next,
          previous,
          setProgress,
          setVolume,
          resume,
          setFirstPlay,
          togglePlayMode,
      } = usePlayer();

  const handleProgressChange = (event, value) => {
    setProgress(value);
  };

  return (
    <Box
      sx={{
        flex: 2,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: 1, // 控制整体内边距
      }}
    >
      {/* 图片和歌曲信息 */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start", // 歌曲信息左对齐
          width: "300px", // 容器宽度与图片保持一致
        }}
      >
        {/* 专辑封面 */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            marginBottom: "8px", // 减小封面和歌曲信息的间隔
          }}
        >
          <img
            src="http://p1.music.126.net/sZ-KVmxSvFiygWyCzxnV8w==/109951169694705559.jpg"
            alt="Album Cover"
            style={{
              width: "300px",
              height: "300px",
              borderRadius: "10px",
              boxShadow: "0 4px 20px rgba(0,0,0,0.5)",
            }}
          />
        </Box>

        {/* 歌曲名称与歌手 */}
        <Box
          sx={{
            width: "100%",
            marginBottom: "8px", // 减小歌曲信息和控件之间的间距
          }}
        >
          <Typography
            variant="h6"
            sx={{
              fontWeight: "bold",
              lineHeight: 1.2,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            Song Title (歌曲名字)
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{
              color: "gray",
              lineHeight: 1.2,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            Artist Name (歌手名字)
          </Typography>
        </Box>
      </Box>

      {/* 播放器控件 */}
      <Box
        sx={{
          width: "300px", // 控件宽度与图片对齐
          marginTop: "8px",
        }}
      >
        {/* 进度条 */}
        <Slider
          value={progress}
          min={0}
          max={165} // 假设总时长为 2:45 = 165 秒
          onChange={handleProgressChange}
          sx={{ color: "#fff" }}
        />

<Box 
  sx={{
    display: "flex", 
    justifyContent: "space-between", 
    alignItems: "center", 
    mt: 0.5
  }}
>
  {/* 左侧时间 */}
  <Typography variant="caption">
    {`${Math.floor(progress / 60)}:${progress % 60 < 10 ? "0" : ""}${progress % 60}`}
  </Typography>

  {/* 右侧时间 */}
  <Typography variant="caption">
    2:45
  </Typography>
</Box>


        {/* 控制按钮 */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "8px", // 减小按钮和进度条的间距
          }}
        >
          <IconButton size="small" color="inherit">
            <ShuffleIcon fontSize="small" />
          </IconButton>
          <IconButton size="small" color="inherit">
            <SkipPreviousIcon fontSize="small" />
          </IconButton>
          <IconButton
            onClick={() => setIsPlaying(!isPlaying)}
            color="inherit"
            sx={{
              fontSize: "1.5rem",
              width: "2.5rem",
              height: "2.5rem",
              bgcolor: "#ff4757",
              borderRadius: "50%",
            }}
          >
            {isPlaying ? (
              <PlayArrowIcon fontSize="small" />
            ) : (
              <Pause fontSize="small" />
            )}
          </IconButton>
          <IconButton size="small" color="inherit">
            <SkipNextIcon fontSize="small" />
          </IconButton>
          <IconButton size="small" color="inherit">
            <RepeatIcon fontSize="small" />
          </IconButton>
        </Box>

        {/* 底部工具栏 */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "8px", // 减小底部控件间距
          }}
        >
          <IconButton size="small" color="inherit">
            <VolumeUpIcon fontSize="small" />
          </IconButton>
          <IconButton onClick={()=>setIsPlayerPageOpen(false)} size="small" color="inherit">
            <Close fontSize="small" />
          </IconButton>
          <IconButton size="small" color="inherit">
            <QueueMusicIcon fontSize="small" />
          </IconButton>
        </Box>
      </Box>
    </Box>
  );
};



// 右侧面板
const LyricShow = () => {
  const lyrics = [
    "我没有任何地限制飞出外太空",
    "你我被潮汐锁定在同步的转动",
    "拜托",
    "越过了黑夜白昼",
    "发现更多可能",
    "我没有任何地限制飞出外太空",
    "你我被潮汐锁定在同步的转动",
    "拜托",
    "越过了黑夜白昼",
    "发现更多可能",
    "我没有任何地限制飞出外太空",
    "你我被潮汐锁定在同步的转动",
    "拜托",
    "越过了黑夜白昼",
    "发现更多可能",
  ];
  return(
    <Box
      sx={{
        marginLeft: "50px",
        flex: 4,
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-start", // 垂直方向顶部对齐
        textAlign: "start", // 歌词居中对齐
        overflowY: "scroll", // 启用滚动条
        height: "100%", // 父容器的高度
        position: "relative",
        paddingTop: "10%", // 歌词从顶部的10%开始
        boxSizing: "border-box", // 确保 padding 不影响高度计算
        // 隐藏滚动条
        "&::-webkit-scrollbar": {
          width: 0,
        },
      }}
    >
      {/* 顶部占位 */}
      <Box
        sx={{
          height: "10%", // 确保顶部有固定占位
          flexShrink: 0, // 禁止占位元素收缩
        }}
      ></Box>
  
      {/* 歌词内容 */}
      {lyrics.map((lyric, index) => (
        <Typography
          key={index}
          // variant="h3"
          sx={{
            fontSize: "2.5rem",
            paddingBottom: "5vh", // 歌词上下间距
            fontFamily: "苹方",
            opacity: index === 1 ? 1 : 0.5, // 高亮当前歌词
            fontWeight:"bold" 
          }}
        >
          {lyric}
        </Typography>
      ))}
  
      {/* 底部动态占位 */}
      <Box
        sx={{
          height: `calc(50vh - ${lyrics.length * 100}rem)`, // 根据歌词数量动态调整占位
          minHeight: "80%", // 设置最小占位高度，防止高度过小
          flexShrink: 0, // 禁止占位元素收缩
        }}
      ></Box>
    </Box>
  );
}


const PlayerPage = () => {
  
  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        flexDirection: "row",
        color: "#fff",
        padding: 3,
        boxSizing: "border-box",
        width: "100%",
      }}
    >
      {/* 左侧面板 */}
      <SongControl />

      {/* 右侧面板 */}
      <LyricShow />
    </Box>
  );
};

export default PlayerPage;
