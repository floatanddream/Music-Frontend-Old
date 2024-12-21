import React, { useState, useEffect, useRef } from "react";
import { Box, Typography, IconButton, Slider, Grid2 } from "@mui/material";
import SkipPreviousIcon from "@mui/icons-material/SkipPrevious";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import SkipNextIcon from "@mui/icons-material/SkipNext";
import { Close, Delete, Pause } from "@mui/icons-material";
import { usePlayerPage } from "../../WebMisc/PlayerPageProvider";
import { usePlayer } from "../../WebMisc/PlayerProvider";
import { useNavigate } from "react-router-dom";
import formatDuration from "../../Utils/formatDuration";
import {
  PlaylistPlay,
  Shuffle,
  Repeat,
  RepeatOne,
  VolumeDown,
  VolumeUp,
} from "@mui/icons-material";
// 左侧面板
const SongControl = () => {
  const { setIsPlayerPageOpen } = usePlayerPage();
  const navigate = useNavigate();
  const {
    state: { songName, artistName, coverUrl, isPlaying, progress, playlist, volume, isFirstPlay, playMode, duration, currentSongId, artists },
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

  const handleProgressChange = (event, newValue) => {
    setProgress(newValue / 100); // 将进度条值（0-100）转换为播放进度（0-1）
  };

  const truncateText = (text, maxLength) => {
    if (text.length > maxLength) {
      return text.substring(0, maxLength) + "...";
    }
    return text;
  };

  const renderArtists = (artists, maxTotalLength = 15) => {
    let totalLength = 0; // 当前累计长度
    let displayedArtists = []; // 显示的歌手数组
    let isTruncated = false; // 是否已被截断

    for (let i = 0; i < artists.length; i++) {
      const artist = artists[i];
      const artistName = artist.artistName;


      // 如果加上当前歌手的名字长度会超过限制
      if (totalLength + artistName.length > maxTotalLength) {
        const remainingLength = maxTotalLength - totalLength;

        // 如果还有剩余长度，用 `truncateText` 截断当前歌手名
        if (remainingLength > 0) {
          displayedArtists.push(
            <span
              key={artist.artistId}
              onClick={() => {
                setIsPlayerPageOpen(false);
                navigate(`/artist?id=${artist.artistId}`);
              }}
              style={{
                color: "#ccc",
                textDecoration: "none",
                cursor: "pointer",
              }}
            >
              {truncateText(artistName, remainingLength)}
            </span>
          );
        }

        isTruncated = true; // 标记为截断
        break; // 退出循环
      } else {
        // 如果名字长度在限制范围内
        totalLength += artistName.length + 2; // 加上名字长度和分隔符的长度
        displayedArtists.push(
          <span
            key={artist.artistId}
            onClick={() => {setIsPlayerPageOpen(false);navigate(`/artist?id=${artist.artistId}`)}}
            style={{

              color: "#fff",
              textDecoration: "none",
              cursor: "pointer",
              "&:hover": {
                color: "#fff",
              }

            }}
          >
            {artistName}
          </span>
        );

        // 如果不是最后一个歌手，添加分隔符 ", "
        if (i < artists.length - 1) {
          displayedArtists.push(" / ");
        }
      }
    }



    // 返回带 Tooltip 的渲染结果
    return (

      <span style={{ cursor: "default" }}>{displayedArtists}</span>

    );
  };


  const handleVolumeChange = (event, newValue) => {
    setVolume(newValue / 100); // 音量范围为 0-1
  };

  const handlePlayPause = () => {
    if (isPlaying) {
      pause();
    } else if (playlist.length > 0) {

      console.log("恢复播放");
      if (isFirstPlay) {
        play(playlist[0]); // 播放第一首歌
        setFirstPlay(false);
      }

      resume(); // 恢复播放



    }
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
        fontFamily: "苹方"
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
            src={coverUrl || "https://via.placeholder.com/50"}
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
              fontFamily: "苹方"
            }}
          >
            {songName || "暂无播放"}
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{
              color: "gray",
              lineHeight: 1.2,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              fontFamily: "苹方",
              paddingTop: 1
            }}
          >
            {renderArtists(artists) || "未知歌手"}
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
          value={progress * 100}
          valueLabelDisplay="auto"
          valueLabelFormat={(value) => {
            const currentTime = (value / 100) * duration; // 当前时间（秒）
            return formatDuration(currentTime); // 格式化为 mm:ss
          }}
          onChange={handleProgressChange}
          sx={{
            color: "white",
            flex: 1, // 自动扩展 Slider 宽度

            "& .MuiSlider-thumb": {
              width: 8,
              height: 8,
              transition: "0.3s cubic-bezier(.47,1.64,.41,.8)",
              "&::before": {
                boxShadow: "0 2px 12px 0 rgba(0,0,0,0.4)",
              },
              "&:hover, &.Mui-focusVisible": {
                boxShadow: `0px 0px 0px 8px rgba(255, 255, 255, 0.16)`,
              },
              "&.Mui-active": {
                width: 20,
                height: 20,
              },
            },
            "& .MuiSlider-rail": {
              opacity: 0.28,
            },
            '& .MuiSlider-valueLabel': {
              lineHeight: 1.2,
              fontSize: 12,
              background: 'unset',
              padding: 0,
              width: 40,
              height: 40,
              backdropFilter: "blur(20px)",
              borderRadius: '50% 50% 50% 0',
              backgroundColor: "rgba(0,0,0,0.5)",
              transformOrigin: 'bottom left',
              transform: 'translate(50%, -100%) rotate(-45deg) scale(0)',
              '&::before': { display: 'none' },
              '&.MuiSlider-valueLabelOpen': {
                transform: 'translate(50%, -100%) rotate(-45deg) scale(1)',
              },
              '& > *': {
                transform: 'rotate(45deg)',
              }
            },
          }}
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
            {formatDuration(progress * duration) || "0:00"}
          </Typography>

          {/* 右侧时间 */}
          <Typography variant="caption">
            {formatDuration(duration) || "0:00"}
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
          {/* 播放模式按钮 */}
          <IconButton onClick={togglePlayMode}>
            {playMode === "order" && <PlaylistPlay sx={{ color: "white" }} />} {/* 顺序播放 */}
            {playMode === "shuffle" && <Shuffle sx={{ color: "white" }} />} {/* 随机播放 */}
            {playMode === "repeat" && <Repeat sx={{ color: "white" }} />} {/* 循环播放 */}
            {playMode === "repeatOne" && <RepeatOne sx={{ color: "white" }} />} {/* 单曲循环 */}
          </IconButton>
          <IconButton onClick={previous} size="small" color="inherit">
            <SkipPreviousIcon fontSize="small" />
          </IconButton>
          <IconButton
            onClick={handlePlayPause}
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
              <Pause fontSize="small" />

            ) : (
              <PlayArrowIcon fontSize="small" />
            )}
          </IconButton>
          <IconButton onClick={next} size="small" color="inherit">
            <SkipNextIcon fontSize="small" />
          </IconButton>
          <IconButton onClick={() => setIsPlayerPageOpen(false)} size="small" color="inherit">
            <Close fontSize="small" />
          </IconButton>
        </Box>

        {/* 底部工具栏 */}
        <Box display="flex" alignItems="center" marginTop={3} gap={3}>
          <VolumeDown sx={{ color: "white" }} />
          <Slider
            value={volume * 100} // 音量转换为 0-100
            onChange={handleVolumeChange} // 处理音量变化
            sx={{
              color: "white",
              // width: "150px",
              // mt: 1,
            }}
          />
          <VolumeUp sx={{ color: "white" }} />
        </Box>
      </Box>
    </Box>
  );
};



// 右侧面板
const LyricShow = () => {
  const { lyrics } = usePlayerPage();
  const {
    state: { progress, currentTime },
    setTime,
  } = usePlayer();
  const [lyricIndex, setLyricIndex] = useState(0); // 当前歌词索引
  const [isUserScrolling, setIsUserScrolling] = useState(false); // 用户滚动状态
  const containerRef = useRef(null); // 歌词容器引用
  const contentRef = useRef(null); // 内容容器引用
  const scrollTimeout = useRef(null); // 滚动定时器
  const translateYRef = useRef(0); // 保存当前 `translateY`

  // 查找当前歌词索引
  const findIndex = (lrcData) => {
    for (let i = 0; i < lrcData.length; i++) {
      if (currentTime + 0.5 < lrcData[i].time) {
        return i - 1;
      }
    }
    return lrcData.length - 1; // 播放到最后一句
  };

  // 滚动到指定歌词位置
  const scrollToCurrentLyric = () => {
    if (!lyrics || !containerRef.current || !contentRef.current || lyrics.length === 0)
      return;

    const containerHeight = containerRef.current.clientHeight; // 容器高度
    const lis = Array.from(contentRef.current.children); // 获取所有歌词行

    // 动态计算每句歌词的高度
    const heights = lis.map((li) => li.offsetHeight);

    // 累积高度计算偏移量
    const offset =
      heights.slice(0, lyricIndex).reduce((sum, height) => sum + height, 0) +
      heights[lyricIndex] / 2 -
      containerHeight / 8; // 滚动到容器的 1/8 位置

    const maxOffset = Math.max(
      0,
      contentRef.current.scrollHeight - containerRef.current.clientHeight
    ); // 最大偏移量
    const clampedOffset = Math.max(0, Math.min(offset, maxOffset));

    // 更新 transform 样式
    translateYRef.current = clampedOffset;
    contentRef.current.style.transform = `translateY(-${clampedOffset}px)`;
  };

  // 监听播放器的时间变化，更新当前歌词索引
  useEffect(() => {
    if (!lyrics || lyrics.length === 0 ) return;
    const index = findIndex(lyrics);
    setLyricIndex(index);
  }, [currentTime, lyrics]);

  // 当歌词索引变化时，滚动到对应位置（如果用户未手动滚动）
  useEffect(() => {
    if (!isUserScrolling) scrollToCurrentLyric();
  }, [lyricIndex,isUserScrolling]);

  // 监听用户滚动行为
  useEffect(() => {
    const container = containerRef.current;
    if (!container || !contentRef.current) return;
  
    // 滚轮事件处理
    const handleWheel = (e) => {
      e.preventDefault(); // 阻止默认滚动行为
      setIsUserScrolling(true);
  
      // 清除停止滚动的定时器
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
  
      // 计算新的偏移量
      const delta = e.deltaY;
      const maxOffset =
        contentRef.current.scrollHeight - container.clientHeight; // 最大偏移量
      const newOffset = Math.max(
        0,
        Math.min(translateYRef.current + delta, maxOffset)
      );
  
      // 更新 translateY
      translateYRef.current = newOffset;
      contentRef.current.style.transform = `translateY(-${newOffset}px)`;
  
      // 设置滚动停止后恢复自动对齐的定时器
      scrollTimeout.current = setTimeout(() => {
        setIsUserScrolling(false);
        scrollToCurrentLyric(); // 恢复到当前歌词位置
      }, 2000); // 停止滚动 2 秒后恢复自动滚动
    };
  
    // 触摸事件处理
    let startY = 0; // 记录触摸起点
    let isTouching = false; // 标记是否正在触摸
  
    const handleTouchStart = (e) => {
      e.preventDefault(); // 阻止默认滚动行为
      if (e.touches.length === 1) {
        isTouching = true;
        startY = e.touches[0].clientY; // 记录触摸起点
        setIsUserScrolling(true); // 用户滚动状态
      }
    };
  
    const handleTouchMove = (e) => {
      e.preventDefault();
      if (!isTouching || e.touches.length !== 1) return;
  
      const currentY = e.touches[0].clientY; // 当前触摸点
      const delta = startY - currentY; // 计算移动距离
      startY = currentY; // 更新起点为当前点
  
      const maxOffset =
        contentRef.current.scrollHeight - container.clientHeight; // 最大偏移量
      const newOffset = Math.max(
        0,
        Math.min(translateYRef.current + delta, maxOffset)
      );
  
      // 更新 translateY
      translateYRef.current = newOffset;
      contentRef.current.style.transform = `translateY(-${newOffset}px)`;
    };
  
    const handleTouchEnd = () => {
      isTouching = false;
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
  
      // 设置滚动停止后恢复自动对齐的定时器
      scrollTimeout.current = setTimeout(() => {
        setIsUserScrolling(false);
        scrollToCurrentLyric(); // 恢复到当前歌词位置
      }, 2000); // 停止滚动 2 秒后恢复自动滚动
    };
  
    // 事件绑定
    container.addEventListener("wheel", handleWheel, { passive: false }); // 鼠标滚轮
    container.addEventListener("touchstart", handleTouchStart, { passive: true }); // 触摸开始
    container.addEventListener("touchmove", handleTouchMove, { passive: false }); // 触摸移动
    container.addEventListener("touchend", handleTouchEnd, { passive: true }); // 触摸结束
  
    // 清理事件监听
    return () => {
      container.removeEventListener("wheel", handleWheel);
      container.removeEventListener("touchstart", handleTouchStart);
      container.removeEventListener("touchmove", handleTouchMove);
      container.removeEventListener("touchend", handleTouchEnd);
    };
  }, []);
  

  return (
    <Box
      ref={containerRef}
      sx={{
        marginLeft: "50px",
        flex: 4,
        overflow: "hidden", // 隐藏滚动条，改为自定义滚动
        height: "100%",
        position: "relative",
        paddingTop: "10%",
        boxSizing: "border-box",
      }}
    >
      {/* 内容容器 */}
      <Box
        ref={contentRef}
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "flex-start",
          transition: isUserScrolling ? "none" : "all 1s cubic-bezier(0.27, 0.57, 0, 0.9)",
        }}
      >
        {lyrics ? (
          lyrics.map((item, index) => (
            <Typography
              onClick={() => {
                setTime(item.time);
              }}
              key={item.time || index}
              sx={{
                cursor: "pointer",
                marginLeft: "5vh",
                overflow: "visible",
                fontSize: "2.5rem",
                fontFamily: "苹方",
                opacity: index === lyricIndex ? 1 : 0.3, // 高亮当前歌词
                fontWeight: "bold",
                color: index === lyricIndex ? "#fff" : "inherit", // 高亮颜色
                transition: "all 0.8s ease", // 平滑动画
                padding: index === lyricIndex ? "5vh 0" : "2.5vh 0", // 当前歌词间隙
                filter: index === lyricIndex ? "brightness(5)" : "none", // 高亮阴影
              }}
            >
              {item.words}
              <Typography
                sx={{
                  fontFamily: "苹方",
                  fontWeight: "bold",
                  color: "#fff",
                  fontSize: "1.5rem",
                }}
              >
                {item.translate}
              </Typography>
            </Typography>
          ))
        ) : (
          <Typography sx={{ fontSize: "1.5rem" }}>暂无歌词</Typography>
        )}
      </Box>
    </Box>
  );
};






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
