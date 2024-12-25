import React, { useEffect, useState } from "react";
import {
    Box,
    Typography,
    Avatar,
    Divider,
    IconButton,
    Button,
    List,
    Dialog,
    DialogTitle,
    DialogContent,
    ButtonGroup,
    Grid,
    CircularProgress,
} from "@mui/material";
import { EditNote, PlayArrow } from "@mui/icons-material";
import { useNavigate, useSearchParams } from "react-router-dom";
import SongListShow from "../MiscCompoents/SongListShow";
import { Settings } from "../../WebMisc/Setting";
import AlbumGrid from "../MiscCompoents/AlbumGrid";
import { usePlayer } from "../../WebMisc/PlayerProvider";
import { useAlert } from "../../WebMisc/AlertProvider";
import axios from "axios";

const ArtistPage = () => {
    const [searchParams] = useSearchParams();
    const artistId = searchParams.get("id");
    const navigate = useNavigate();

    const [artist, setArtist] = useState({});
    const [songs, setSongs] = useState([]);
    const [albums, setAlbums] = useState([]);
    const [loading, setLoading] = useState(true); // 用于加载逻辑
    const [dialogOpen, setDialogOpen] = useState(false);
    const [activeTab, setActiveTab] = useState("songs"); // 用于管理当前展示内容
    const { addIdsToPlaylist } = usePlayer();
    const { showAlert } = useAlert();
    const [error, setError] = useState(null);
    

    // 请求数据
    useEffect(() => {
        const fetchArtistData = async () => {
            setLoading(true); // 开始加载
            try {
                const response = await axios.get(
                    `http://${Settings.Server_Host}:7777/api/artists/${artistId}`
                );
                const data = response.data;
                if (data.success) {
                    setArtist(data.data.artist);
                    setSongs(data.data.songs);
                    setAlbums(data.data.albums);

                } else {
                    showAlert(
                        "error",
                        "获取数据失败: " + data.errorMsg + data.errorReason
                    );
                    setError(response.data.errorMsg || "未知错误");

                }
            } catch (error) {
                showAlert("error", "获取数据失败: " + error.message);
                setError("无法连接到服务器，请稍后重试。");

            } finally {
                setLoading(false); // 加载完成
            }
        };

        fetchArtistData();
    }, [artistId]);

    // 切换按钮
    const handleTabChange = (tab) => {
        setActiveTab(tab);
    };

    if (loading) {
        // 如果正在加载，显示加载动画
        return (
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    height: "100vh",
                }}
            >
                <CircularProgress color="primary" />
            </Box>
        );
    }

    if (error) {
        return (
          <Box sx={{ textAlign: "center", padding: 4 }}>
            <Typography variant="h6" sx={{ color: "#fff", fontWeight: "bold" }}>
              歌手页面加载失败
            </Typography>
            <Typography variant="body2" sx={{ color: "#bbb", marginTop: 1 }}>
              {error}
            </Typography>
          </Box>
        );
      }

    return (
        <>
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
                    src={`http://${Settings.Server_Host}:9000/artistpicture/Artist-Pic-x1024/${artist.picFilename}`}
                    alt={artist.artistName}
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
                    <Typography
                        variant="h5"
                        sx={{ color: "#fff", fontWeight: "bold", marginBottom: 1 }}
                    >
                        {artist.artistName}
                    </Typography>
                    <Typography variant="caption" sx={{ color: "#bbb" }}>
                        性别: {artist.artistGender === "Male" ? "男" : "女"}
                    </Typography>
                    <Typography
                        sx={{
                            maxWidth: 300,
                            paddingBottom: 1,
                            borderRadius: 2,
                            color: "#ccc",
                            fontSize: "0.9rem",
                        }}
                    >
                        {artist.artistDesp ? (
                            <>
                                {artist.artistDesp.length > 50 ? (
                                    <>
                                        {artist.artistDesp.slice(0, 50)}...
                                        <Button
                                            variant="text"
                                            size="small"
                                            sx={{
                                                color: "#1db954",
                                                textTransform: "none",
                                            }}
                                            onClick={() => setDialogOpen(true)}
                                        >
                                            详细
                                        </Button>
                                    </>
                                ) : (
                                    artist.artistDesp
                                )}
                            </>
                        ) : (
                            "暂无歌手描述"
                        )}
                    </Typography>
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

            <Divider
                sx={{
                    borderColor: "rgba(255, 255, 255, 0.2)",
                    marginBottom: 2,
                }}
            />

            <ButtonGroup variant="contained" aria-label="Basic button group">
                <Button onClick={() => handleTabChange("songs")}>歌手歌曲</Button>
                <Button onClick={() => handleTabChange("albums")}>歌手专辑</Button>
                <Button onClick={() => handleTabChange("bio")}>歌手简介</Button>
            </ButtonGroup>
            <br />
            <br />
            {/* 根据选项展示不同内容 */}
            {activeTab === "songs" && (
                <>
                    <Typography
                        variant="h6"
                        sx={{
                            color: "#fff",
                            fontWeight: "bold",
                            marginBottom: 2,
                        }}
                    >
                        歌曲列表({songs.length})
                    </Typography>
                    {songs.length > 0 ? (
                        <List sx={{ padding: 0 }}>
                            <SongListShow
                                SongData={songs}
                                playAll={addIdsToPlaylist}
                            />
                        </List>
                    ) : (
                        <Typography sx={{ color: "#ccc" }}>
                            该歌手没有歌曲信息。
                        </Typography>
                    )}
                </>
            )}
            {activeTab === "albums" && (
                <>
                    <Typography
                        variant="h6"
                        sx={{
                            color: "#fff",
                            fontWeight: "bold",
                            marginBottom: 2,
                        }}
                    >
                        专辑列表({albums.length})
                    </Typography>
                    <AlbumGrid albums={albums} />
                </>
            )}
            {activeTab === "bio" && (
                <Typography sx={{ color: "#ccc",whiteSpace: 'pre-wrap' }}>
                    {artist.artistDesp ? artist.artistDesp : "暂无歌手简介"}
                </Typography>
            )}
            <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)}>
                <DialogTitle>歌手描述</DialogTitle>
                <DialogContent>
                    <Typography
                        sx={{
                            whiteSpace: "pre-wrap",
                            wordWrap: "break-word",
                            overflowWrap: "break-word",
                        }}
                    >
                        {artist.artistDesp}
                    </Typography>
                </DialogContent>
            </Dialog>
        </>
    );
};

export default ArtistPage;
