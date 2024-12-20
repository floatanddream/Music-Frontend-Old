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
    state: { progress, duration,currentTime },setTime,
  } = usePlayer();
  const [lyricIndex, setLyricIndex] = useState(0);
  const [isUserScrolling, setIsUserScrolling] = useState(false); // 用户滚动状态
  const containerRef = useRef(null); // 歌词容器引用
  const contentRef = useRef(null); // 内容容器引用
  let scrollTimeout = useRef(null); // 定时器引用

  // 查找当前歌词的索引
  const findIndex = (lrcData) => {
    for (let i = 0; i < lrcData.length; i++) {
      if (currentTime < lrcData[i].time) {
        return i - 1;
      }
    }
    return lrcData.length - 1; // 播放到最后一句
  };

  // 监听播放器的时间变化，更新当前歌词的索引
  useEffect(() => {
    if (!lyrics || lyrics.length === 0 || !progress || isUserScrolling) return;
    const index = findIndex(lyrics);
    setLyricIndex(index);
  }, [progress, lyrics, isUserScrolling]);

  // 滚动到指定歌词位置
  const scrollToCurrentLyric = () => {
    if (!lyrics || !containerRef.current || !contentRef.current || lyrics.length === 0)
      return;

    const containerHeight = containerRef.current.clientHeight; // 容器高度
    const lis = Array.from(contentRef.current.children); // 获取所有歌词元素

    // 动态计算每句歌词的高度
    const heights = lis.map((li) => li.offsetHeight);

    // 累积高度计算出当前位置的偏移量
    const offset =
      heights.slice(0, lyricIndex).reduce((sum, height) => sum + height, 0) + // 前几行的总高度
      heights[lyricIndex] / 2 - // 当前歌词的一半高度
      containerHeight / 8; // 滚动到容器的 1/8 位置

    // 限制偏移量范围
    const maxOffset = Math.max(
      0,
      contentRef.current.clientHeight
    ); // 最大偏移量
    const clampedOffset = Math.max(0, Math.min(offset, maxOffset));

    // 设置 transform 样式
    contentRef.current.style.transform = `translateY(-${clampedOffset}px)`;

    // 高亮当前歌词
    lis.forEach((li, index) => {
      if (index === lyricIndex) {
        li.classList.add("active");
      } else {
        li.classList.remove("active");
      }
    });
  };

  // 当歌词索引变化时，滚动到对应位置（如果用户未手动滚动）
  useEffect(() => {
    if (!isUserScrolling) scrollToCurrentLyric();
  }, [lyricIndex]);

  // 监听用户滚动行为
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      // contentRef.current.style.transform = `translateY(-0px)`;
      //滚动到容器的位置

      setIsUserScrolling(true);

      // 清除之前的定时器
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);

      // 设置新的定时器，用户停止滚动后恢复自动滚动
      scrollTimeout.current = setTimeout(() => {
        setIsUserScrolling(false);
        scrollToCurrentLyric(); // 用户停止滚动后，恢复到当前歌词位置
      }, 2000); // 停止滚动 2 秒后恢复自动滚动
    };

    container.addEventListener("scroll", handleScroll);

    return () => {
      container.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <Box
      ref={containerRef}
      sx={{
        marginLeft: "50px",
        flex: 4,
        overflow: "auto", // 容器可以滚动
        height: "100%", // 父容器的高度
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
            onClick={()=>{setTime(item.time)}}
              key={item.time || index}
              sx={{
                cursor: "pointer",
                marginLeft:"5vh",
                overflow:"visible",
                fontSize: "2.5rem",
                fontFamily: "苹方",
                opacity: index === lyricIndex ? 1 : 0.3, // 高亮当前歌词
                fontWeight: "bold",
                color: index === lyricIndex ? "#fff" : "inherit", // 高亮颜色
                transition: "all 0.8s ease", // 平滑动画，包括间距和颜色变化
                padding: index === lyricIndex ? "5vh 0" : "3vh 0", // 当前歌词上下间隙加倍
                // 高亮歌词添加阴影
                // filter: index === lyricIndex ? "drop-shadow(0 0 10px #000)" : "none",
              }}
              className={index === lyricIndex ? "active" : ""}
            >
              {item.words}
              <Typography sx={{fontFamily:"苹方",fontWeight:"bold",color:"#fff",fontSize: "1.5rem",}}>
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
