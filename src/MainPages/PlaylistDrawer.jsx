import React,{useEffect,useRef} from "react";
import {
    Box,
    Typography,
    List,
    ListItem,
    ListItemText,
    ListItemAvatar,
    Avatar,
    IconButton,
} from "@mui/material";
import { PlayArrow, Delete, PlaylistAdd } from "@mui/icons-material";
import { motion, AnimatePresence } from "framer-motion";
import { usePlayer } from "../WebMisc/PlayerProvider";
import { Settings } from "../WebMisc/Setting";

// 格式化歌曲时长
function formatDuration(durationInSeconds) {
    const minutes = Math.floor(durationInSeconds / 60);
    const seconds = durationInSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}


function PlaylistDrawer({ isOpen, toggleDrawer }) {
    const { state:{
        playlist,
        currentSongId,
    },
    playlistDetails, play, deleteSong, insertNext } = usePlayer();

    const drawerRef = useRef(null); // 用于检测点击区域

    // 检测点击是否发生在 Drawer 外部
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (drawerRef.current && !drawerRef.current.contains(event.target)) {
                toggleDrawer(false); // 关闭 Drawer
            }
        };

        if (isOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isOpen, toggleDrawer]);

    // Framer Motion 动画配置
    const drawerVariants = {
        hidden: { x: "100%", opacity: 0 },
        visible: {
            x: 0,
            opacity: 1,
            transition: { type: "spring", stiffness: 300, damping: 30 },
        },
        exit: { x: "100%", opacity: 0, transition: { type: "spring", stiffness: 300, damping: 30 } },
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    variants={drawerVariants}
                    style={{
                        position: "fixed",
                        bottom: "100px",
                        right: "0px",
                        height: "500px",
                        width: "400px",
                        background: "linear-gradient(42deg, rgb(29 31 33 / 66%), rgb(40 44 52 / 93%))",
                        boxShadow: "-2px 0 5px rgba(0,0,0,0.2)",
                        zIndex: 1300,
                        borderRadius: "10px 0 0 10px",
                    }}
                    ref={drawerRef} // 给 Drawer 添加 ref
                >
                    <Box sx={{ padding: 2, height: "90%", display: "flex", flexDirection: "column" }}>
                        <Typography
                            variant="h6"
                            sx={{ color: "#fff", marginBottom: 2, textAlign: "center", fontWeight: "bold" }}
                        >
                            当前播放列表 ({playlistDetails.length || 0})
                        </Typography>

                        <List
                            sx={{
                                flex: 1,
                                overflowY: "auto",
                                overflowX: "hidden",
                                padding: 0,
                                "&::-webkit-scrollbar": {
                                    width: "6px",
                                    backgroundColor: "rgba(255, 255, 255, 0.0)",
                                },
                                "&::-webkit-scrollbar-thumb": {
                                    backgroundColor: "rgba(255, 255, 255, 0.3)",
                                    borderRadius: "5px",
                                    transition: "background-color 0.3s",
                                },
                                "&::-webkit-scrollbar-thumb:hover": {
                                    backgroundColor: "rgba(255, 255, 255, 0.5)",
                                },
                            }}
                        >
                            {playlistDetails.map((song) => (
                                <ListItem
                                className={currentSongId === song.songId ? "active" : ""}
                                    key={song.songId}
                                    sx={{
                                        background: "rgba(255, 255, 255, 0.1)",
                                        borderRadius: 3,
                                        marginBottom: 1,
                                        position: "relative",
                                        width: "100%",
                                        "&:hover .actions": { opacity: 1 },
                                        "&:hover .Duration": { opacity: 0 },
                                        marginRight: "10px",
                                        transition:"0.3s",
                                        "&.active": {
                                            background: "rgba(255, 255, 255, 0.2)",
                                        }
                                    }}
                                >
                                    <ListItemAvatar>
                                        <Avatar
                                            src={`http://${Settings.Server_Host}:9000/songpicture/Songs-Pic-x1024/${song.picFilename}` || ""}
                                            alt={song.title || "未命名歌曲"}
                                            sx={{ width: 48, height: 48, flexShrink: 0 }}
                                        />
                                    </ListItemAvatar>
                                    <ListItemText
                                        primary={
                                            <Typography
                                                sx={{
                                                    color: "#fff",
                                                    fontSize: "0.9rem",
                                                    fontWeight: "bold",
                                                    whiteSpace: "nowrap",
                                                    overflow: "hidden",
                                                    textOverflow: "ellipsis",
                                                    color: currentSongId === song.songId ? "#ff0000d1" : "#ddd",
                                                }}
                                                noWrap
                                            >
                                                {song.title || "未知标题"}
                                            </Typography>
                                        }
                                        secondary={
                                            <Typography
                                                sx={{
                                                    color: "#aaa",
                                                    fontSize: "0.8rem",
                                                    whiteSpace: "nowrap",
                                                    overflow: "hidden",
                                                    textOverflow: "ellipsis",
                                                    color: currentSongId === song.songId ? "#ff0000c1" : "#ddd"
                                                }}
                                                noWrap
                                            >
                                                {song.artist || "未知艺术家"}
                                            </Typography>
                                        }
                                    />
                                    <Typography
                                        className="Duration"
                                        sx={{
                                            transition: "opacity 0.3s",
                                            color: "#ddd",
                                            fontSize: "0.8rem",
                                            marginRight: 1,
                                            whiteSpace: "nowrap",
                                        }}
                                    >
                                        {formatDuration(song.duration)}
                                    </Typography>
                                    <Box
                                        className="actions"
                                        sx={{
                                            display: "flex",
                                            gap: 1,
                                            position: "absolute",
                                            right: 8,
                                            alignItems: "center",
                                            opacity: 0,
                                            transition: "opacity 0.3s",
                                        }}
                                        onClick={(e) => e.stopPropagation()} // 阻止事件冒泡
                                    >
                                        <IconButton edge="end" aria-label="play" onClick={() => play(song.songId)}>
                                            <PlayArrow sx={{ color: "#fff" }} />
                                        </IconButton>
                                        <IconButton edge="end" aria-label="delete" onClick={() => deleteSong(song.songId)}>
                                            <Delete sx={{ color: "#fff" }} />
                                        </IconButton>
                                        <IconButton edge="end" aria-label="insert-next" onClick={() => insertNext(song.songId)}>
                                            <PlaylistAdd sx={{ color: "#fff" }} />
                                        </IconButton>
                                    </Box>
                                </ListItem>
                            ))}
                        </List>
                    </Box>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

export default PlaylistDrawer;
