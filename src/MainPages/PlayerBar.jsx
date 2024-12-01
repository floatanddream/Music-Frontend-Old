import React, { useState } from "react";
import {
    AppBar,
    Toolbar,
    Box,
    IconButton,
    Slider,
    Typography,
    Avatar,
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
    VolumeDown
} from "@mui/icons-material";
import { usePlayer } from "../WebMisc/PlayerProvider";

export default function PlayerBar() {
    


    const {
        state: { songName, artistName, coverUrl, isPlaying, progress, playlist,volume },
        play,
        pause,
        next,
        previous,
        setProgress,
        setVolume
    } = usePlayer();

    const handleVolumeChange = (event, newValue) => {
        setVolume(newValue / 100); // 音量范围为 0-1
      };

    const handlePlayPause = () => {
        if (isPlaying) {
            pause();
        } else if (playlist.length > 0) {
            play(playlist[0]); // 播放列表中第一首歌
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
                backgroundColor: "#1E1E1E",
                padding: "10px 20px",
                zIndex: 1200,
            }}
        >
            <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
                {/* 左侧: 歌曲图片、名称、歌手 */}
                <Box display="flex" alignItems="center" gap={2} sx={{ minWidth: "200px", maxWidth: "300px" }}>
    <Avatar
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
            {artistName || "未知歌手"}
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
                    <Slider
                        value={progress*100}
                        onChange={handleProgressChange}
                        sx={{
                            color: "white",
                            width: "100%",
                            mt: 1,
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
                        }}
                    />
                </Box>

                {/* 右侧: 喜欢按钮、音量、播放列表 */}
                <Box display="flex" alignItems="center" gap={2}>
                    <IconButton>
                        <FavoriteBorder sx={{ color: "white" }} />
                    </IconButton>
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
                    <IconButton>
                        <PlaylistPlay sx={{ color: "white" }} />
                    </IconButton>
                </Box>
            </Toolbar>
        </AppBar>
    );
}
