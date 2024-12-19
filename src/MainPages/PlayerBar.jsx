import React, { useState } from "react";
import {
    AppBar,
    Toolbar,
    Box,
    IconButton,
    Slider,
    Typography,
    Avatar,
    Button,
    Tooltip



} from "@mui/material";
import {
    PlayArrow,
    Pause,
    SkipNext,
    SkipPrevious,
    FavoriteBorder,
    Favorite,
    VolumeUp,
    PlaylistPlay,
    VolumeDown,
    Shuffle,
    Repeat,
    RepeatOne,
    List as ListIcon,
    
} from "@mui/icons-material";
import { usePlayer } from "../WebMisc/PlayerProvider";
import { motion, AnimatePresence } from "framer-motion";
import { Settings } from "../WebMisc/Setting";
import PlaylistDrawer from "./PlaylistDrawer";
import formatDuration from "../Utils/formatDuration";
import { useUser } from "../WebMisc/UserProvider";
import { useNavigate } from "react-router-dom";
import { usePlayerPage } from "../WebMisc/PlayerPageProvider";



export default function PlayerBar() {
    const navigate = useNavigate();
    const {setIsPlayerPageOpen}=usePlayerPage();
    const [isDrawerOpen, setDrawerOpen] = useState(false);
    const [isAnimating, setAnimating] = useState(false);

    const toggleDrawer = (open) => {
        if (!open) {
            // 开启动画时的延迟
            setAnimating(true); // 标记动画进行中
            setTimeout(() => {
                setDrawerOpen(false); // 关闭抽屉状态
                setAnimating(false); // 动画结束后清除标记
            }, 300); // 延迟与退出动画时长匹配
        } else {
            setDrawerOpen(true); // 打开抽屉
        }
    };
    const { likeSong, unlikeSong, userLikes } = useUser();

    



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
                            onClick={() => navigate(`/artist?id=${artist.artistId}`)}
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
                        onClick={() => navigate(`/artist?id=${artist.artistId}`)}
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

    const handleProgressChange = (event, newValue) => {
        setProgress(newValue / 100); // 将进度条值（0-100）转换为播放进度（0-1）
    };

    return (
        <AppBar
            position="fixed"
            color="primary"
            sx={{
                top: "auto",
                bottom: 0,
                backgroundColor: "rgb(9 9 9 / 73%)",
                padding: "10px 20px",
                zIndex: 1200,
                backdropFilter: "blur(10px)",
                border: "2px solid rgba(0,0,0)",
                boxSizing: "border-box",
            }}
        >
            <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
                {/* 左侧: 歌曲图片、名称、歌手 */}
                <Box display="flex" alignItems="center" gap={2} sx={{ minWidth: "200px", maxWidth: "300px" }}>
                    <Avatar
                    onClick={()=>{setIsPlayerPageOpen(true)}}
                        src={coverUrl || "https://via.placeholder.com/50"}
                        alt="Song Cover"
                        sx={{
                            width: 50,
                            height: 50,
                            borderRadius: 2,
                            backgroundColor: "rgba(0,0,0,0.08)",
                        }}
                    />
                    <Box sx={{ overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis", width: "100%" }}>
                        <Typography variant="body1" color="white" sx={{ fontSize: "16px", fontWeight: "bold" }}>
                            {songName || "暂无播放"}
                        </Typography>
                        <Typography variant="body2" color="gray" sx={{ fontSize: "14px" }}>
                            {renderArtists(artists) || "未知歌手"}
                        </Typography>
                    </Box>
                </Box>

                {/* 中间: 播放控制和进度条 */}
                <Box
                    display="flex"
                    alignItems="center"
                    flexDirection="column"
                    sx={{ flex: 1, mx: 4 }}
                >
                    <Box display="flex" alignItems="center" gap={2}>
                        <IconButton onClick={previous}>
                            <SkipPrevious sx={{ color: "white" }} />
                        </IconButton>
                        <IconButton onClick={handlePlayPause}>
                            {isPlaying ? (
                                <Pause sx={{ color: "white" }} />
                            ) : (
                                <PlayArrow sx={{ color: "white" }} />
                            )}
                        </IconButton>
                        <IconButton onClick={next}>
                            <SkipNext sx={{ color: "white" }} />
                        </IconButton>
                    </Box>

                    {/* 添加进度显示 */}
                    <Box display="flex" alignItems="center" width="100%" sx={{ mt: 1 }}>
                        <Typography
                            variant="body2"
                            color="white"
                            sx={{ minWidth: "40px", textAlign: "center" }}
                        >
                            {formatDuration(progress * duration) || "0:00"}
                        </Typography>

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
                                mx: 2, // 左右间距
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
                                    height:40,
                                    backdropFilter:"blur(20px)",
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

                        <Typography
                            variant="body2"
                            color="white"
                            sx={{ minWidth: "40px", textAlign: "center" }}
                        >
                            {formatDuration(duration) || "0:00"}
                        </Typography>
                    </Box>
                </Box>


                {/* 右侧: 喜欢按钮、音量、播放列表 */}
                <Box display="flex" alignItems="center" gap={3}>
                    <Button
                        onClick={() =>
                            userLikes.includes(currentSongId)
                                ? unlikeSong(currentSongId)
                                : likeSong(currentSongId)
                        }
                        sx={{
                            minWidth: "32px",
                            padding: "4px",
                        }}
                    >
                        {userLikes.includes(currentSongId) ? (
                            <Favorite sx={{ color: "red" }} />
                        ) : (
                            <FavoriteBorder sx={{ color: "#ccc" }} />
                        )}
                    </Button>
                    <Box display="flex" alignItems="center" gap={1}>
                        <VolumeDown sx={{ color: "white" }} />
                        <Slider
                            value={volume * 100} // 音量转换为 0-100
                            onChange={handleVolumeChange} // 处理音量变化
                            sx={{
                                color: "white",
                                width: "150px",
                                mt: 1,
                            }}
                        />
                        <VolumeUp sx={{ color: "white" }} />
                    </Box>
                    <IconButton onClick={toggleDrawer}>
                        <ListIcon sx={{ color: "white" }} />
                        {/* 点击图标后显示的 PlaylistDrawer */}
                        {(isDrawerOpen || isAnimating) && (
                            <Box sx={{ position: "absolute", top: -400, right: -100 }}>
                                <PlaylistDrawer isOpen={isDrawerOpen} toggleDrawer={toggleDrawer} />
                            </Box>
                        )}
                    </IconButton>
                    {/* 播放模式按钮 */}
                    <IconButton onClick={togglePlayMode}>
                        {playMode === "order" && <PlaylistPlay sx={{ color: "white" }} />} {/* 顺序播放 */}
                        {playMode === "shuffle" && <Shuffle sx={{ color: "white" }} />} {/* 随机播放 */}
                        {playMode === "repeat" && <Repeat sx={{ color: "white" }} />} {/* 循环播放 */}
                        {playMode === "repeatOne" && <RepeatOne sx={{ color: "white" }} />} {/* 单曲循环 */}
                    </IconButton>
                </Box>
            </Toolbar>
        </AppBar>
    );
}
