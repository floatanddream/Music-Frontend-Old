import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import {
    Avatar,
    Box,
    Button,
    CircularProgress,
    Grid,
    TextField,
    Typography,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
} from "@mui/material";
import axios from "axios";
import { useUser } from "../../WebMisc/UserProvider";
import { Settings } from "../../WebMisc/Setting";
import { useAlert } from "../../WebMisc/AlertProvider";

const UserProfileEdit = () => {
    const { updateUser } = useUser();
    const [searchParams] = useSearchParams();
    const userId = searchParams.get("id");
    const { showAlert } = useAlert();

    const [userInfo, setUserInfo] = useState({
        username: "",
        email: "",
        bio: "",
        userSex: "",
        birthDate: "",
        locationArea: "",
    });
    const [profilePic, setProfilePic] = useState(null);
    const [previewUrl, setPreviewUrl] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUserInfo = async () => {
            try {
                const response = await axios.get(
                    `http://${Settings.Server_Host}:7777/api/users/getinfo/${userId}`,
                    {
                        headers: { Authorization: localStorage.getItem("authToken") },
                    }
                );
                const data = response.data.data.userInfo;
                setUserInfo(data);
                setPreviewUrl(
                    `http://${Settings.Server_Host}:9000/userpicture/User-Pic-x1024/${data.profilePicUrl}`
                );
            } catch (error) {
                showAlert("error", "获取用户信息失败！");
            } finally {
                setLoading(false);
            }
        };
        fetchUserInfo();
    }, [userId]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setUserInfo((prevState) => ({
            ...prevState,
            [name]: value,
        }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        setProfilePic(file);
        if (file) {
            const filePreviewUrl = URL.createObjectURL(file);
            setPreviewUrl(filePreviewUrl);
        }
    };

    const handleUploadPic = async () => {
        if (!profilePic) {
            showAlert("error", "请选择图片！");
            return;
        }
        const formData = new FormData();
        formData.append("profilePic", profilePic);
        formData.append("userId", userId);

        try {
            const response = await axios.post(
                `http://${Settings.Server_Host}:7777/api/users/upload/pic`,
                formData,
                {
                    headers: {
                        Authorization: localStorage.getItem("authToken"),
                        "Content-Type": "multipart/form-data",
                    },
                }
            );
            if (response.data.success) {
                updateUser();
                showAlert("success", "头像上传成功！");
            } else {
                showAlert("error", response.data.errorMsg || "头像上传失败！");
            }
        } catch (error) {
            console.error("上传头像失败：", error);
            showAlert("error", "上传头像失败！");
        }
    };

    const handleSave = async () => {
        try {
            const response = await axios.put(
                `http://${Settings.Server_Host}:7777/api/users/update/${userId}`,
                {
                    ...userInfo,
                    userId,
                },
                {
                    headers: { Authorization: localStorage.getItem("authToken") },
                }
            );
            if (response.data.success) {
                updateUser();
                showAlert("success", "用户信息保存成功！");
            } else {
                showAlert("error", response.data.errorMsg || "用户信息保存失败！");
            }
        } catch (error) {
            console.error("保存用户信息失败：", error);
            showAlert("error", "保存用户信息失败！");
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

    return (
        <Box
            sx={{
                maxWidth: 600, margin: "0 auto",
                padding: 5,
                backgroundColor: "rgba(0, 0, 0, 0.5)", borderRadius: "8px",
            }}
        >
            <Typography variant="h4" gutterBottom sx={{ color: "white" }}>
                编辑个人资料
            </Typography>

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

                {/* 用户头像 */}
                <Avatar
                    src={previewUrl}
                    sx={{
                        width: 120,
                        height: 120,
                        zIndex: 2,
                        margin: "auto",
                        border: "4px solid white",
                        position: "relative",
                        marginTop: "50px",
                    }}
                />


            </Box>
            <Button
                variant="outlined"
                component="label"
                sx={{ marginTop: 2, zIndex: 2 }}
            >
                选择头像
                <input type="file" hidden onChange={handleFileChange} />
            </Button>
            <Button
                variant="contained"
                sx={{ marginTop: 2, marginLeft: 2 }}
                onClick={handleUploadPic}
            >
                上传头像
            </Button>

            <Grid container spacing={2} sx={{ marginTop: 2 }}>
                <Grid item xs={12} sm={6}>
                    <TextField
                        fullWidth
                        label="昵称"
                        name="username"
                        value={userInfo.username}
                        onChange={handleInputChange}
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
                </Grid>
                <Grid item xs={12} sm={6}>
                    <TextField
                        fullWidth
                        label="邮箱"
                        name="email"
                        value={userInfo.email}
                        onChange={handleInputChange}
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
                </Grid>
                <Grid item xs={12}>
                    <TextField
                        fullWidth
                        label="简介"
                        name="bio"
                        multiline
                        rows={3}
                        value={userInfo.bio}
                        onChange={handleInputChange}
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
                </Grid>
                <Grid item xs={12} sm={6}>
                    <FormControl fullWidth>
                        <InputLabel>性别</InputLabel>
                        <Select
                            name="userSex"
                            value={userInfo.userSex || ""}
                            onChange={handleInputChange}
                            sx={{
                                marginBottom: 2,
                                borderRadius: 1, // 圆角
                                backgroundColor: "transparent", // 设置背景为透明
                                color: "#fff", // 设置文字颜色为白色
                                "& .MuiOutlinedInput-root": {
                                    "& fieldset": {
                                        borderColor: "#fff", // 设置边框颜色为白色
                                    },
                                    "&:hover fieldset": {
                                        borderColor: "#fff", // 设置悬停时的边框颜色为白色
                                    },
                                    "&.Mui-focused fieldset": {
                                        borderColor: "#fff", // 设置选中时的边框颜色为白色
                                    },
                                },
                            }}
                        >
                            <MenuItem value="Male">男</MenuItem>
                            <MenuItem value="Female">女</MenuItem>
                        </Select>
                    </FormControl>

                </Grid>
                <Grid item xs={12} sm={6}>
                    <TextField
                        fullWidth
                        type="date"
                        label="生日"
                        name="birthDate"
                        value={userInfo.birthDate}
                        onChange={handleInputChange}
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
                        InputLabelProps={{
                            shrink: true,
                        }}
                    />
                </Grid>
                <Grid item xs={12}>
                    <TextField
                        fullWidth
                        label="地区"
                        name="locationArea"
                        value={userInfo.locationArea}
                        onChange={handleInputChange}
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
                </Grid>
            </Grid>

            <Box sx={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
                <Button variant="contained" onClick={handleSave} fullWidth>
                    保存
                </Button>
                <Button
                    variant="outlined"
                    onClick={() => window.history.back()}
                    fullWidth
                    sx={{ marginLeft: 2 }}
                >
                    取消
                </Button>
            </Box>
        </Box>
    );
};

export default UserProfileEdit;
