import React from "react";
import { Box, Typography, Avatar, Button } from "@mui/material";
import Masonry from "@mui/lab/Masonry";
import { useNavigate } from "react-router-dom";
import { Settings } from "../../WebMisc/Setting";

const PlaylistGrid = ({ playlists }) => {
    const navigate = useNavigate();

    return (
        <Box sx={{ padding: 2 }}>
            <Masonry columns={{ xs: 1, sm: 2, md: 3, lg: 4 }} spacing={3}>
                {playlists.map((playlist) => (
                    <Box
                        key={playlist.playlistId}
                        sx={{
                            backgroundColor: "#1a1a1a",
                            borderRadius: "8px",
                            padding: 2,
                            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.2)",
                            overflow: "hidden",
                            transition: "all 0.3s ease",
                            position: "relative",
                            "&:hover": {
                                boxShadow: "0 8px 12px rgba(0, 0, 0, 0.3)",
                                filter:"brightness(1.3)"
                            },
                            cursor: "pointer",
                            
                        }}
                        onClick={() =>
                                    navigate(`/playlist?id=${playlist.playlistId}`)
                                }
                    >
                        {/* 歌单封面 */}
                        <Avatar
                            sx={{
                                width: "100%",
                                height: "auto",
                                borderRadius: "8px",
                                objectFit: "cover",
                                boxShadow: "0 4px 6px rgba(0, 0, 0, 0.3)",
                            }}
                            src={`http://${Settings.Server_Host}:9000/playlistpicture/Playlist-Pic-x1024/${playlist.coverUrl}`}
                            alt={playlist.name}
                        />

                        {/* 歌单信息 */}
                        <Box sx={{ marginTop: 2 }}>
                            <Typography
                                variant="h6"
                                sx={{
                                    color: "#fff",
                                    fontWeight: "bold",
                                    
                                }}
                                
                            >
                                {playlist.name}
                            </Typography>
                            <Typography variant="caption" sx={{ color: "#888" }}>
                                创建时间:{" "}
                                {new Date(playlist.createdAt).toLocaleDateString()}
                            </Typography>
                            <Typography
                                variant="body2"
                                sx={{
                                    color: "#ccc",
                                    marginTop: 1,
                                    maxHeight: 80,
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                    display: "-webkit-box",
                                    WebkitBoxOrient: "vertical",
                                    WebkitLineClamp: 2, // 限制两行
                                }}
                            >
                                {playlist.description || "暂无歌单描述"}
                            </Typography>
                        </Box>
                    </Box>
                ))}
            </Masonry>
        </Box>
    );
};

export default PlaylistGrid;
