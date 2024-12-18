import React from "react";
import { Box, Typography, Avatar, IconButton } from "@mui/material";
import Masonry from "@mui/lab/Masonry";
import { PlayArrow } from "@mui/icons-material";
import { Settings } from "../../WebMisc/Setting";
import { usePlayer } from "../../WebMisc/PlayerProvider";
import { useNavigate } from "react-router-dom";
import renderArtists from "./renderArtists";


const SongGrid = ({ songs }) => {
    const {insertNext}=usePlayer();
    const navigate = useNavigate();
    return (
        <Box sx={{ padding: 2 }}>
            <Masonry columns={{ xs: 1, sm: 2, md: 3, lg: 4 }} spacing={3}>
                {songs.map((song) => (
                    <Box
                        key={song.songId}
                        sx={{
                            backgroundColor: "#1a1a1a",
                            borderRadius: "8px",
                            padding: 2,
                            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.2)",
                            overflow: "hidden",
                            position: "relative", // 便于覆盖按钮定位
                            
                            "&:hover": {
                                boxShadow: "0 8px 12px rgba(0, 0, 0, 0.3)",
                                filter:"brightness(1.3)",
                            },
                        }}
                    >
                        {/* 歌曲封面 */}
                        <Box
                            sx={{
                                position: "relative",
                                width: "100%",
                                height: "auto",
                            }}
                        >
                            <Avatar
                                sx={{
                                    width: "100%",
                                    height: "auto",
                                    borderRadius: "8px",
                                    objectFit: "cover",
                                    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.3)",
                                }}
                                src={`http://${Settings.Server_Host}:9000/songpicture/Songs-Pic-x1024/${song.picFilename}`}
                                alt={song.title}
                            />

                            {/* 播放按钮覆盖层 */}
                            <Box
                            
                                sx={{
                                    position: "absolute",
                                    top: 0,
                                    left: 0,
                                    width: "100%",
                                    height: "100%",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    backgroundColor: "rgba(0, 0, 0, 0.3)",
                                    opacity: 0, // 默认隐藏
                                    transition: "opacity 0.5s ease",
                                    borderRadius: "8px",
                                    backdropFilter:"blur(3px)",
                                    "&:hover": {
                                        opacity: 1, // 鼠标悬停时显示按钮
                                    },
                                }}
                            >
                                <IconButton
                                    onClick={() => insertNext(song.songId)}
                                    sx={{
                                        backgroundColor: "rgba(255, 255, 255, 0.8)",
                                        "&:hover": {
                                            backgroundColor: "#fff",
                                        },
                                    }}
                                >
                                    <PlayArrow sx={{ color: "#000", fontSize: 40 }} />
                                </IconButton>
                            </Box>
                        </Box>

                        {/* 歌曲信息 */}
                        <Box sx={{ marginTop: 2 }}>
                            <Typography
                                variant="h6"
                                sx={{
                                    color: "#fff",
                                    fontWeight: "bold",
                                }}
                            >
                                {song.title}
                            </Typography>
                            <Typography
                                variant="body2"
                                sx={{
                                    color: "#bbb",
                                    marginBottom: 1,
                                }}
                            >
                                {/* {song.artist} */}
                                {renderArtists(song.artists,100,navigate)}
                            </Typography>
                            <Typography onClick={()=>navigate(`/album?id=${song.albums[0].albumId}`)} 
                            variant="caption" 
                            sx={{ color: "#888",cursor:"pointer" }}>
                                {song.albums[0].albumName}
                            </Typography>
                        </Box>
                    </Box>
                ))}
            </Masonry>
        </Box>
    );
};

export default SongGrid;
