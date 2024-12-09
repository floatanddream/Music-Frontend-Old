import React, { useRef } from "react";
import {
    Box,
    Card,
    CardMedia,
    CardContent,
    Typography,
    Button,
    IconButton,
} from "@mui/material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { Settings } from "../../WebMisc/Setting";
import { usePlayer } from "../../WebMisc/PlayerProvider";
function SongDisplay({ songs }) {
    const { addToPlaylist,insertNext } = usePlayer();
    const scrollRef = useRef(null);

    const handleScroll = (direction) => {
        const scrollAmount = 1024; // 每次滚动的距离
        if (scrollRef.current) {
            scrollRef.current.scrollBy({
                left: direction === "left" ? -scrollAmount : scrollAmount,
                behavior: "smooth",
            });
        }
    };

    return (
        <Box sx={{ position: "relative", width: "100%", }}>
            {/* 左侧翻页按钮 */}
            <IconButton
                onClick={() => handleScroll("left")}
                sx={{
                    position: "absolute",
                    left: 0,
                    top: "50%",
                    transform: "translateY(-50%)",
                    backgroundColor: "rgba(255, 255, 255, 0.8)",
                    backdropFilter: "blur(10px)",
                    zIndex: 2,
                    "&:hover": {
                        backgroundColor: "rgba(255, 255, 255, 1)",
                    },
                }}
            >
                <ArrowBackIosNewIcon />
            </IconButton>

            {/* 水平滚动容器 */}
            <Box
                ref={scrollRef}
                sx={{
                    display: "flex",
                    overflowX: "auto",
                    gap: 2,
                    padding: 5,
                    scrollBehavior: "smooth",
                    "&::-webkit-scrollbar": { display: "none" },
                }}
            >
                {songs?.map((song) => (
                    
                    <Card
                        onClick={() => {
                           insertNext(song.songId)
                        }
                        }
                        key={song.songId}
                        sx={{
                            cursor:"pointer",
                            background: "rgba(255,255,255,0.0)",
                            minWidth: 200,
                            maxWidth: 250,
                            borderRadius: 3,
                            transition: "transform 0.3s, box-shadow 0.3s, filter 0.3s",
                            "&:hover": {
                                transform: "scale(1.1)",
                                zIndex: 1,
                                boxShadow: "0 4px 20px rgba(255, 255, 255, 0.5)", // 辉光效果
                                filter: "brightness(1.2)", // 增加亮度效果
                            },
                            boxShadow: 4,
                        }}
                    >
                        {/* 封面图片 */}
                        <CardMedia
                            component="img"
                            height="160"
                            image={`http://${Settings.Server_Host}:9000/songpicture/Songs-Pic-x1024/${song.picFilename}`}
                            alt={`歌曲 ${song.title}`}
                            sx={{
                                borderRadius: "8px 8px 0 0",
                                objectFit: "cover",
                            }}
                        />
                        {/* 卡片内容 */}
                        <CardContent
                            sx={{
                                padding: 2,
                                backgroundColor: "rgba(255, 255, 255, 1)",
                                backdropFilter: "blur(10px)",
                                borderRadius: "0 0 8px 8px",
                            }}
                        >
                            <Typography
                                variant="h6"
                                sx={{
                                    fontSize: "1rem",
                                    fontWeight: "bold",
                                    whiteSpace: "nowrap",
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                }}
                            >
                                {song.title}
                            </Typography>
                            <Typography
                                variant="body2"
                                color="text.secondary"
                                sx={{
                                    mt: 1,
                                    whiteSpace: "nowrap",
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                }}
                            >
                                {song.artist || "未知歌手"}
                            </Typography>
                        </CardContent>
                    </Card>
                ))}
            </Box>

            {/* 右侧翻页按钮 */}
            <IconButton
                onClick={() => handleScroll("right")}
                sx={{
                    position: "absolute",
                    right: 0,
                    top: "50%",
                    transform: "translateY(-50%)",
                    backgroundColor: "rgba(255, 255, 255, 0.8)",
                    backdropFilter: "blur(10px)",
                    zIndex: 2,
                    "&:hover": {
                        backgroundColor: "rgba(255, 255, 255, 1)",
                    },
                }}
            >
                <ArrowForwardIosIcon />
            </IconButton>
        </Box>
    );
}

export default SongDisplay;
