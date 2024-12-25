import React, { useState } from "react";
import {
    Box,
    Typography,
    Avatar,
    Button,
    Dialog,
    DialogTitle,
    DialogContent,
} from "@mui/material";
import Masonry from "@mui/lab/Masonry"; // 导入 Masonry
import { Settings } from "../../WebMisc/Setting";
import {  useNavigate} from "react-router-dom";

// 专辑展示组件
const AlbumGrid = ({ albums }) => {
    const [dialogOpen, setDialogOpen] = useState(false);
    const [selectedDescription, setSelectedDescription] = useState("");
    const navigate = useNavigate();

    const handleOpenDescription = (description) => {
        setSelectedDescription(description);
        setDialogOpen(true);
    };

    return (
        <>
            {/* Masonry 瀑布流布局 */}
            <Box sx={{ padding: 2 }}>
                <Masonry columns={{ xs: 1, sm: 2, md: 3, lg: 4 }} spacing={3}>
                    {albums.map((album) => (
                        <Box
                            key={album.albumId}
                            sx={{
                                backgroundColor: "#1a1a1a",
                                borderRadius: "8px",
                                padding: 2,
                                boxShadow: "0 4px 6px rgba(0, 0, 0, 0.2)",
                                overflow: "hidden",
                                position: "relative",
                                "&:hover": {
                                    boxShadow: "0 8px 12px rgba(0, 0, 0, 0.3)",
                                },
                            }}
                        >
                            {/* 专辑封面 */}
                            <Avatar
                                sx={{
                                    width: "100%",
                                    height: "auto",
                                    borderRadius: "8px",
                                    objectFit: "cover",
                                    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.3)",
                                }}
                                src={`http://${Settings.Server_Host}:9000/songpicture/Songs-Pic-x1024/${album.picFilename}`}
                                alt={album.albumName}
                            />

                            {/* 专辑信息 */}
                            <Box button onClick={()=>navigate(`/album?id=${album.albumId}`)} sx={{ marginTop: 2 }}>
                                <Typography variant="h6" sx={{ color: "#fff", fontWeight: "bold" }}>
                                    {album.albumName}
                                </Typography>
                                <Typography variant="body2" sx={{ color: "#bbb" }}>
                                    {album.albumArtist}
                                </Typography>
                                <Typography variant="caption" sx={{ color: "#888" }}>
                                    发布日期: {new Date(album.releaseDate).toLocaleDateString()}
                                </Typography>
                                <Typography
                                    variant="body2"
                                    sx={{
                                        color: "#ccc",
                                        position: "relative", // 相对定位
                                        maxHeight: 100, // 限制描述高度
                                        overflow: "hidden", // 隐藏溢出内容
                                        "&::after": {
                                            content: '""',
                                            position: "absolute",
                                            bottom: 0,
                                            left: 0,
                                            width: "100%",
                                            height: "2rem",
                                            background: "linear-gradient(to bottom, rgba(26, 26, 26, 0), rgba(26, 26, 26, 1))",
                                        },
                                    }}
                                >
                                    {album.description ? (
                                        <>
                                            {album.description.length > 50 ? (
                                                <>
                                                    {album.description}
                                                    <Button
                                                        variant="text"
                                                        size="small"
                                                        sx={{
                                                            position: "absolute",
                                                            bottom: "0.2rem",
                                                            right: 0,
                                                            color: "#1db954",
                                                            textTransform: "none",
                                                            backgroundColor: "rgba(26, 26, 26, 0.3)",
                                                            zIndex: 2, // 确保按钮位于顶层
                                                        }}
                                                        onClick={(e) => {e.stopPropagation(); // 阻止事件冒泡;
                                                                        handleOpenDescription(album.description)}}
                                                    >
                                                        详细
                                                    </Button>
                                                </>
                                            ) : (
                                                album.description
                                            )}
                                        </>
                                    ) : (
                                        "暂无专辑描述"
                                    )}
                                </Typography>

                            </Box>
                        </Box>
                    ))}
                </Masonry>
            </Box>

            {/* 描述 Dialog */}
            <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)}>
                <DialogTitle>专辑描述</DialogTitle>
                <DialogContent>
                    <Typography
                        sx={{
                            whiteSpace: "pre-wrap",
                            wordWrap: "break-word",
                            overflowWrap: "break-word",
                        }}
                    >
                        {selectedDescription}
                    </Typography>
                </DialogContent>
            </Dialog>
        </>
    );
};

export default AlbumGrid;
