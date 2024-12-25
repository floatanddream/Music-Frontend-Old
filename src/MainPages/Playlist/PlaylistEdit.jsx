import React, { useState, useEffect } from "react";
import {
    Box,
    TextField,
    Button,
    Typography,
    CircularProgress,
    Avatar,
} from "@mui/material";
import axios from "axios"; // 直接引入 Axios
import { useSearchParams, useNavigate } from "react-router-dom"; // 用于获取 URL 参数
import { Settings } from "../../WebMisc/Setting";
import { useAlert } from "../../WebMisc/AlertProvider";
import { useUser } from "../../WebMisc/UserProvider";
import { useDialog } from "../../WebMisc/DialogProvider";
import DeletePlaylistDialog from "./DeletePlaylistDialog";
const PlaylistEdit = () => {
    const [searchParams] = useSearchParams(); // 获取 URL 中的参数
    const playlistId = searchParams.get("id"); // 获取 id 参数

    const [loading, setLoading] = useState(true);
    const [playlist, setPlaylist] = useState(null);
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [coverFile, setCoverFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const { showAlert } = useAlert(); // 使用 showAlert 方法
    const navigate = useNavigate();
    const { updateUser } = useUser();
    const { openDialog, closeDialog } = useDialog();
    const [uploadCoverLoading, setUploadCoverLoading] = useState(false);
    useEffect(() => {
        if (!playlistId) {
            showAlert("error", "缺少歌单 ID！");
            return;
        }

        // 获取歌单数据
        axios
            .get(`http://${Settings.Server_Host}:7777/api/playlists/${playlistId}`)
            .then((response) => {
                if (response.data.success) {
                    const playlistData = response.data.data.playlist;
                    setPlaylist(playlistData);
                    setName(playlistData.name);
                    setDescription(playlistData.description);
                    setPreviewUrl(`http://${Settings.Server_Host}:9000/playlistpicture/Playlist-Pic-x1024/${playlistData.coverUrl}`); // 初始化封面预览
                }
            })
            .catch((err) => {
                console.error("Error fetching playlist data:", err);
                showAlert("error", "加载歌单信息失败！");
            })
            .finally(() => setLoading(false));
    }, [playlistId]);

    const handleDeletePlaylistDialog = (playlistId, playlistName) => {
        openDialog(
            <DeletePlaylistDialog playlistId={playlistId}
                playlistName={playlistName}
                onClose={closeDialog}
                navigate={navigate} />
        )
    }

    const handleCoverChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            setCoverFile(file);
            setPreviewUrl(URL.createObjectURL(file)); // 本地图片预览
        }
    };

    const handleUploadCover = async () => {
        if (!coverFile) {
            showAlert("error", "请先选择一张图片！");
            return;
        }
        setUploadCoverLoading(true);
        const formData = new FormData();
        formData.append("playlistId", playlistId);
        formData.append("playlistPic", coverFile);

        try {
            await axios.post(
                `http://${Settings.Server_Host}:7777/api/playlists/upload/cover`,
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                        Authorization: localStorage.getItem("authToken"),
                    },
                }
            );
            showAlert("success", "封面上传成功！");
            updateUser();
            setUploadCoverLoading(false);
        } catch (err) {
            console.error("上传失败！", err);
            showAlert("error", "封面上传失败！");
            setUploadCoverLoading(false);
        }
    };

    const handleSubmit = async () => {
        const updatedData = {
            name,
            description,
        };

        try {
            const response = await axios.put(
                `http://${Settings.Server_Host}:7777/api/playlists/update/${playlistId}`,
                updatedData,
                {
                    headers: {
                        Authorization: localStorage.getItem("authToken"),
                    },
                }
            );
            if (response.data.success) {
                showAlert("success", "歌单信息更新成功！");
                updateUser();
            } else {
                showAlert("error", "歌单信息更新失败！");
            }
        } catch (err) {
            console.error("Error updating playlist:", err);
            showAlert("error", "歌单信息更新失败！");
        }
    };

    if (loading) {
        return (
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    height: "100vh",
                }}
            >
                <CircularProgress />
            </Box>
        );
    }

    if (!playlist) {
        return <Typography variant="h5">无法加载歌单信息</Typography>;
    }

    return (
        <Box sx={{
            maxWidth: 600, margin: "0 auto",
            padding: 5,
            backgroundColor: "rgba(0, 0, 0, 0.5)", borderRadius: "8px",
        }}>
            <Typography variant="h4" gutterBottom sx={{ color: 'white' }}>
                编辑歌单信息
            </Typography>
            <Typography variant="h5" gutterBottom sx={{ color: 'white' }}>
                {playlist.name}
            </Typography>

            {/* 带模糊背景的 Box */}
            {previewUrl && (
                <Box
                    sx={{
                        position: "relative",
                        marginBottom: 2,
                        height: "300px",
                        borderRadius: "8px",
                        overflow: "hidden",
                    }}
                >
                    {/* 模糊背景 */}
                    <Box
                        sx={{
                            position: "absolute",
                            top: 0,
                            left: 0,
                            width: "100%",
                            height: "100%",
                            backgroundImage: `url(${previewUrl})`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            filter: "blur(10px)",
                            zIndex: 1,
                        }}
                    ></Box>
                    {/* 图片预览 */}
                    <Avatar
                        src={previewUrl}
                        alt="Playlist Cover"
                        style={{
                            position: "absolute",
                            top: "50%",
                            left: "50%",
                            transform: "translate(-50%, -50%)",
                            width: 225,
                            height: 225,
                            zIndex: 2,
                            border: "4px solid white",
                        }}
                    ></Avatar>
                </Box>
            )}

            <Button variant="contained" component="label" sx={{ marginBottom: 2 }}>
                选择封面
                <input type="file" hidden  accept="image/*" onChange={handleCoverChange} />
            </Button>
            <Button
                variant="outlined"
                sx={{ marginBottom: 2, marginLeft: 2 }}
                onClick={handleUploadCover}
                disabled={!coverFile}
            >
                {uploadCoverLoading ? <CircularProgress size={20} color="inherit" /> : "确认上传"}
            </Button>

            <TextField
                label="歌单名"
                variant="outlined"
                fullWidth
                value={name}
                onChange={(e) => setName(e.target.value)}
                sx={{
                    marginBottom: 2,
                    borderRadius: 1, // 圆角
                    "& .MuiOutlinedInput-root": {
                        color: "white", // 输入文字颜色
                        "& fieldset": {
                            borderColor: "rgba(255, 255, 255, 0.7)", // 边框颜色
                        },
                        "&:hover fieldset": {
                            borderColor: "white", // 悬停时的边框颜色
                        },
                        "&.Mui-focused fieldset": {
                            borderColor: "white", // 聚焦时的边框颜色
                        },
                    },
                    "& .MuiInputLabel-root": {
                        color: "rgba(255, 255, 255, 0.7)", // 标签文字颜色
                    },
                    "& .MuiInputLabel-root.Mui-focused": {
                        color: "white", // 聚焦时的标签文字颜色
                    },
                }}
            />

            <TextField
                label="描述"
                variant="outlined"
                multiline
                rows={4}
                fullWidth
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                sx={{
                    marginBottom: 2,
                    borderRadius: 1, // 圆角
                    "& .MuiOutlinedInput-root": {
                        color: "white", // 输入文字颜色
                        "& fieldset": {
                            borderColor: "rgba(255, 255, 255, 0.7)", // 边框颜色
                        },
                        "&:hover fieldset": {
                            borderColor: "white", // 悬停时的边框颜色
                        },
                        "&.Mui-focused fieldset": {
                            borderColor: "white", // 聚焦时的边框颜色
                        },
                    },
                    "& .MuiInputLabel-root": {
                        color: "rgba(255, 255, 255, 0.7)", // 标签文字颜色
                    },
                    "& .MuiInputLabel-root.Mui-focused": {
                        color: "white", // 聚焦时的标签文字颜色
                    },
                }}
            />


            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between", // 左右两侧对齐
                    alignItems: "center", // 垂直居中对齐
                    marginTop: 2, // 上下外边距
                }}
            >
                {/* 左边的按钮组 */}
                <Box
                    sx={{
                        display: "flex",
                        gap: 2, // 按钮之间的间距
                    }}
                >
                    <Button variant="contained" color="primary" onClick={handleSubmit}>
                        保存修改
                    </Button>
                    <Button
                        variant="contained"
                        color="warning"
                        onClick={() => navigate(`/playlist?id=${playlistId}`)}
                    >
                        返回
                    </Button>
                </Box>

                {/* 右边的删除按钮 */}
                <Button
                    variant="contained"
                    color="error"
                    onClick={() => handleDeletePlaylistDialog(playlist.playlistId, playlist.name)}
                >
                    删除
                </Button>
            </Box>
        </Box>
    );
};

export default PlaylistEdit;
