import React, { useState } from "react";
import {
    Box,
    Typography,
    Avatar,
    Button,
    Dialog,
    DialogTitle,
    DialogContent,
    Grid,
} from "@mui/material";

import { Settings } from "../../WebMisc/Setting";

// 专辑展示组件
const AlbumGrid = ({ albums }) => {
    const [dialogOpen, setDialogOpen] = useState(false);
    const [selectedDescription, setSelectedDescription] = useState("");

    const handleOpenDescription = (description) => {
        setSelectedDescription(description);
        setDialogOpen(true);
    };

    return (
        <>
            <Grid container spacing={3}>
                {albums.map((album) => (
                    <Grid item xs={12} sm={6} md={4} key={album.albumId}>
                        <Box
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
                            <Avatar
                                sx={{
                                    width: 150,
                                    height: 150,
                                    borderRadius: "8px",
                                    objectFit: "cover",
                                    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.3)",
                                }}
                                src={`http://${Settings.Server_Host}:9000/songpicture/Songs-Pic-x1024/${album.picFilename}`}
                                alt={album.albumName}
                            />
                            <Box sx={{ marginTop: 2 }}>
                                <Typography variant="h6" sx={{ color: "#fff", fontWeight: "bold" }}>
                                    {album.albumName}
                                </Typography>
                                <Typography variant="body2" sx={{ color: "#bbb" }}>
                                    {album.albumArtist}
                                </Typography>
                                <Typography variant="caption" sx={{ color: "#888", marginBottom: 1 }}>
                                    发布日期: {new Date(album.releaseDate).toLocaleDateString()}
                                </Typography>
                                <Typography
                                    variant="body2"
                                    sx={{
                                        color: "#ccc",
                                        maxHeight: 50,
                                        overflow: "hidden",
                                        textOverflow: "ellipsis",
                                    }}
                                >
                                    {album.description ? (
                                        <>
                                            {album.description.length > 50 ? (
                                                <>
                                                    {album.description.slice(0, 50)}...
                                                    <Button
                                                        variant="text"
                                                        size="small"
                                                        sx={{ color: "#1db954", textTransform: "none" }}
                                                        onClick={() => handleOpenDescription(album.description)}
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
                    </Grid>
                ))}
            </Grid>

            <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)}>
                <DialogTitle>专辑描述</DialogTitle>
                <DialogContent>
                    <Typography sx={{ whiteSpace: "pre-wrap", wordWrap: "break-word", overflowWrap: "break-word" }}>
                        {selectedDescription}
                    </Typography>
                </DialogContent>
            </Dialog>
        </>
    );
};
export default AlbumGrid;