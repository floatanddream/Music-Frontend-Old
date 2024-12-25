import React, { useEffect, useState } from "react";
import {
    Box,
    Typography,
    Avatar,
    Divider,
    Button,
    List,
    Dialog,
    DialogTitle,
    DialogContent,
    IconButton,
    ButtonGroup,
    CircularProgress,
} from "@mui/material";
import { PlayArrow } from "@mui/icons-material";
import { useSearchParams, Link } from "react-router-dom";
import SongListShow from "../MiscCompoents/SongListShow";
import { Settings } from "../../WebMisc/Setting";
import { usePlayer } from "../../WebMisc/PlayerProvider";
import { useAlert } from "../../WebMisc/AlertProvider";
import axios from "axios";

const AlbumDetailPage = () => {
    const [searchParams] = useSearchParams();
    const albumId = searchParams.get("id");
    const [album, setAlbum] = useState({});
    const [songs, setSongs] = useState([]);
    const [artists, setArtists] = useState([]);
    const [loading, setLoading] = useState(true); // 加载状态
    const [dialogOpen, setDialogOpen] = useState(false);
    const [activeTab, setActiveTab] = useState("songs"); // 用于管理当前展示内容
    const { addIdsToPlaylist } = usePlayer();
    const { showAlert } = useAlert();
    const [error, setError] = useState(null);
    

    // 切换按钮
    const handleTabChange = (tab) => {
        setActiveTab(tab);
    };

    // 请求数据
    useEffect(() => {
        setLoading(true); // 开始加载
        axios
            .get(`http://${Settings.Server_Host}:7777/api/albums/${albumId}`)
            .then((response) => {
                const data = response.data;
                if (data.success) {
                    setAlbum(data.data.album);
                    setSongs(data.data.songs);
                    setArtists(data.data.artists);
                } else {
                    showAlert("error", "获取数据失败：" + data.errorMsg + data.errorReason);
                    setError(response.data.errorMsg || "未知错误");
                }
            })
            .catch((error) => {
                showAlert("error", "获取数据失败：" + error.message);
                setError("无法连接到服务器，请稍后重试。");
            })
            .finally(() => {
                setLoading(false); // 加载完成
            });
    }, [albumId]);

    if (loading) {
        // 加载中显示 MUI 的 CircularProgress
        return (
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    height: "100vh",
                }}
            >
                <CircularProgress sx={{ color: "#1db954" }} />
            </Box>
        );
    }

    if (error) {
            return (
              <Box sx={{ textAlign: "center", padding: 4 }}>
                <Typography variant="h6" sx={{ color: "#fff", fontWeight: "bold" }}>
                  专辑页面加载失败
                </Typography>
                <Typography variant="body2" sx={{ color: "#bbb", marginTop: 1 }}>
                  {error}
                </Typography>
              </Box>
            );
          }

    return (
        <>
            {/* 专辑头部信息 */}
            <Box
                sx={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    marginBottom: 3,
                    flexWrap: "wrap",
                }}
            >
                <Avatar
                    src={`http://${Settings.Server_Host}:9000/songpicture/Songs-Pic-x1024/${album.picFilename}`}
                    alt={album.albumName}
                    sx={{
                        width: 150,
                        height: 150,
                        border: "2px solid #1db954",
                        boxShadow: "0 4px 6px rgba(0, 0, 0, 0.3)",
                    }}
                />
                <Box
                    sx={{
                        marginLeft: 3,
                        flex: 1,
                        display: "flex",
                        flexDirection: "column",
                    }}
                >
                    {/* 专辑名称 */}
                    <Typography variant="h5" sx={{ color: "#fff", fontWeight: "bold", marginBottom: 1 }}>
                        {album.albumName}
                    </Typography>

                    {/* 歌手信息 */}
                    {artists.length > 0 && (
                        <Typography variant="caption" sx={{ color: "#ccc", marginBottom: 1 }}>
                            歌手：
                            {artists.map((artist, index) => (
                                <Link
                                    key={artist.artistId}
                                    to={`/artist?id=${artist.artistId}`}
                                    style={{ textDecoration: "none" }}
                                >
                                    {artist.artistName}
                                    {index < artists.length - 1 && " / "}
                                </Link>
                            ))}
                        </Typography>
                    )}

                    {/* 发行日期 */}
                    <Typography variant="caption" sx={{ color: "#bbb", marginBottom: 1 }}>
                        发行日期: {new Date(album.releaseDate).toLocaleDateString()}
                    </Typography>

                    {/* 专辑描述 */}
                    <Typography variant="caption" sx={{ color: "#ccc", maxWidth: 500 }}>
                        {album.description ? (
                            <>
                                {album.description.length > 50 ? (
                                    <>
                                        {album.description.slice(0, 50)}...
                                        <Button
                                            variant="text"
                                            size="small"
                                            sx={{ color: "#1db954", textTransform: "none" }}
                                            onClick={() => setDialogOpen(true)}
                                        >
                                            详细
                                        </Button>
                                    </>
                                ) : (
                                    album.description
                                )}
                            </>
                        ) : (
                            "暂无专辑介绍"
                        )}
                    </Typography>

                    {/* 播放全部按钮 */}
                    <IconButton
                        variant="contained"
                        color="primary"
                        onClick={() => {
                            const songIds = songs.map((song) => song.songId);
                            addIdsToPlaylist(songIds);
                        }}
                        sx={{
                            borderRadius: 3,
                            width: "15%",
                            backgroundColor: "#ce1d1da1",
                            color: "#fff",
                            fontWeight: "bold",
                            textTransform: "none",
                            fontSize: "0.9rem",
                            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.2)",
                            ":hover": { backgroundColor: "#ce1d1d" },
                        }}
                    >
                        <PlayArrow />
                        播放全部
                    </IconButton>
                </Box>
            </Box>

            <Divider sx={{ borderColor: "rgba(255, 255, 255, 0.2)", marginBottom: 2 }} />
            <ButtonGroup variant="contained" aria-label="Basic button group">
                <Button onClick={() => handleTabChange("songs")}>专辑歌曲</Button>
                <Button onClick={() => handleTabChange("bio")}>专辑介绍</Button>
            </ButtonGroup>
            <br />
            <br />
            {activeTab === "songs" && (
                <>
                    {/* 歌曲列表 */}
                    <Typography variant="h6" sx={{ color: "#fff", fontWeight: "bold", marginBottom: 2 }}>
                        歌曲列表({songs.length})
                    </Typography>
                    {songs.length > 0 ? (
                        <List sx={{ padding: 0 }}>
                            <SongListShow SongData={songs} playAll={addIdsToPlaylist} />
                        </List>
                    ) : (
                        <Typography sx={{ color: "#ccc" }}>该专辑没有歌曲信息。</Typography>
                    )}
                </>
            )}
            {activeTab === "bio" && (
                <Typography sx={{ color: "#ccc",whiteSpace: 'pre-wrap' }}>
                    {album.description ? album.description : "暂无专辑简介"}
                </Typography>
            )}

            {/* 专辑介绍对话框 */}
            <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)}>
                <DialogTitle>专辑介绍</DialogTitle>
                <DialogContent>
                    <Typography
                        sx={{
                            whiteSpace: "pre-wrap",
                            wordWrap: "break-word",
                            overflowWrap: "break-word",
                        }}
                    >
                        {album.description}
                    </Typography>
                </DialogContent>
            </Dialog>
        </>
    );
};

export default AlbumDetailPage;
