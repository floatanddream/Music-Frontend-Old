import React, { useEffect, useState } from "react";
import { Box, Avatar, Typography, Button, Divider } from "@mui/material";
import { motion } from "framer-motion";
import { useAlert } from "../../WebMisc/AlertProvider";
import { Settings } from "../../WebMisc/Setting";

const UserInfoModal = ({ user: propUser, isOpen, onClose }) => {
    const { showAlert } = useAlert();

    const [user, setUser] = useState(propUser); // 初始化为传入的用户数据
    const [loading, setLoading] = useState(false); // 加载状态

    // 从 URL 查询参数获取 userId，或者默认加载 199 用户
    const userId = new URLSearchParams(location.search).get("id") || 199;

    // 封装获取用户数据的函数
    const fetchUserData = async (id) => {
        setLoading(true); // 开始加载
        try {
            const response = await fetch(`http://${Settings.Server_Host}:7777/api/users/getinfo/${id}`);
            const data = await response.json();
            if (data.success) {
                setUser(data.data); // 更新用户数据
            } else {
                showAlert("error", "获取用户信息失败");
            }
        } catch (error) {
            showAlert("error", "网络错误");
        } finally {
            setLoading(false); // 结束加载
        }
    };

    // 检测是否需要加载用户数据
    useEffect(() => {
        if (!propUser) {
            fetchUserData(userId);
        }
    }, [propUser, userId]);

    // 加载状态
    if (!isOpen) return null;
    if (!isOpen || loading) {
 
        return (
            <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
                <Typography variant="h6">加载中...</Typography>
            </Box>
        );
    }

    if (!user) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
                <Typography variant="h6" color="error">用户信息加载失败</Typography>
            </Box>
        );
    }

    return (
        <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.3 }}
>
            <Box
                sx={{
                    position: "fixed",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    width: "80%",
                    maxWidth: "1000px",
                    bgcolor: "rgba(255,255,255,0.9)",
                    boxShadow: 24,
                    p: 3,
                    borderRadius: 2,
                    display: "flex",
                    height: "70%",
                    overflow: "hidden",
                }}
            >
                {/* 左侧 - 用户信息 */}
                <Box
                    sx={{
                        width: "30%",
                        textAlign: "center",
                        padding: 2,
                        borderRight: "1px solid #ccc",
                    }}
                >
                    <Box sx={{ position: "relative", height: 200, mb: 2 }}>
                        {/* 背景图片 */}
                        <Box
                            sx={{
                                position: "absolute",
                                top: 0,
                                left: 0,
                                width: "100%",
                                height: "100%",
                                backgroundImage: user.userInfo.center_background_pic
                                    ? `url(http://${Settings.Server_Host}:9000/userpicture/User-Pic-x1024/${user.userInfo.profilePicUrl})`
                                    : "url('https://via.placeholder.com/300x200')",
                                backgroundSize: "cover",
                                backgroundPosition: "center",
                                borderRadius: 2,
                                filter: "brightness(0.7) blur(2px)",
                            }}
                        />
                        {/* 用户头像 */}
                        <Avatar
                            src={user.userInfo.profilePicUrl ? `http://${Settings.Server_Host}:9000/userpicture/User-Pic-x1024/${user.userInfo.profilePicUrl}` : "/default-avatar.png"}
                            alt={user.userInfo.username}
                            sx={{
                                width: 100,
                                height: 100,
                                border: "4px solid white",
                                position: "absolute",
                                bottom: -30,
                                left: "50%",
                                transform: "translateX(-50%)",
                            }}
                        />
                    </Box>
                    {/* 用户基本信息 */}
                    <Typography variant="h6" sx={{ padding: "10px" }}>{user.userInfo.username || "未知用户"}</Typography>
                    <Typography variant="body2" color="textSecondary">邮箱：{user.userInfo.email || "未绑定"}</Typography>
                    <Typography variant="body2" color="textSecondary">等级：{user.userInfo.userLevel || "未知"}</Typography>
                    <Typography variant="body2" color="textSecondary">生日：{user.userInfo.birthDate || "未提供"}</Typography>
                    <Typography variant="body2" color="textSecondary">性别：{user.userInfo.userSex || "未提供"}</Typography>
                    <Typography variant="body2" color="textSecondary">会员等级：{user.userInfo.membershipLevel || "免费"}</Typography>
                    <Typography variant="body2" color="textSecondary">地区：{user.userInfo.locationArea || "未提供"}</Typography>
                    {/* 按钮 */}
                    <Button onClick={onClose} variant="contained" color="primary" sx={{ mt: 2 }}>关闭</Button>
                </Box>

                {/* 右侧 - 用户内容 */}
                {/* 右侧 - 用户喜欢的内容 */}
                <Box
                    sx={{
                        width: "70%",
                        padding: 2,
                        overflowY: "auto", // 支持竖向滚动
                        ml: 2,
                    }}
                >
                    {/* 喜欢的歌曲 */}
                    <Typography variant="h6" sx={{ mb: 2 }}>
                        喜欢的歌曲
                    </Typography>
                    <Box
                        sx={{
                            display: "flex",
                            overflowX: "auto", // 横向滚动条
                            gap: 2,
                        }}
                    >
                        {user.likedSongs && user.likedSongs.length > 0 ? (
                            user.likedSongs.map((song) => (
                                <Box
                                    key={song.songId}
                                    sx={{
                                        minWidth: 120,
                                        textAlign: "center",
                                        maxWidth: 120,
                                    }}
                                >
                                    <Avatar
                                        // src={song.coverUrl}
                                        src={`http://${Settings.Server_Host}:9000/songpicture/Songs-Pic-x1024/${song.picFilename}`}
                                        alt={song.title}
                                        sx={{
                                            width: 80,
                                            height: 80,
                                            margin: "0 auto",
                                        }}
                                    />
                                    <Typography variant="body2" sx={{
                                        mt: 1,
                                        whiteSpace: "nowrap", // 禁止换行
                                        overflow: "hidden",   // 隐藏超出部分
                                        textOverflow: "ellipsis", // 超出显示省略号
                                        width: "100%",               // 限制最大宽度为 100px

                                    }}>
                                        {song.title}
                                    </Typography>
                                    <Typography variant="inherit" color="textSecondary" sx={{
                                        // position:"relative",
                                        fontSize: "12px",
                                        mt: 1,
                                        whiteSpace: "nowrap", // 禁止换行
                                        overflow: "hidden",   // 隐藏超出部分
                                        textOverflow: "ellipsis", // 超出显示省略号
                                        width: "100%",               // 限制最大宽度为 100px

                                    }}>
                                        {song.artist}
                                    </Typography>
                                </Box>
                            ))
                        ) : (
                            <Typography variant="body2" color="textSecondary">暂无喜欢的歌曲</Typography>
                        )}
                    </Box>
                    <Divider sx={{ my: 2 }} />

                    {/* 创建的歌单 */}
                    <Typography variant="h6" sx={{ mb: 2 }}>
                        创建的歌单
                    </Typography>
                    <Box
                        sx={{
                            display: "flex",
                            overflowX: "auto", // 横向滚动条
                            gap: 2,
                        }}
                    >
                        {user.createdPlaylists && user.createdPlaylists.length > 0 ? (
                            user.createdPlaylists.map((playlist) => (
                                <Box
                                    key={playlist.id}
                                    sx={{
                                        minWidth: 120,
                                        textAlign: "center",
                                    }}
                                >
                                    <Avatar
                                        // src={playlist.coverUrl}
                                        src={`http://${Settings.Server_Host}:9000/playlistpicture/Playlist-Pic-x1024/${playlist.coverUrl}`}
                                        alt={playlist.name}
                                        sx={{
                                            width: 80,
                                            height: 80,
                                            margin: "0 auto",
                                        }}
                                    />
                                    <Typography variant="body2" sx={{
                                        mt: 1,
                                        whiteSpace: "nowrap", // 禁止换行
                                        overflow: "hidden",   // 隐藏超出部分
                                        textOverflow: "ellipsis", // 超出显示省略号
                                        width: "100%",        // 需要设置宽度
                                    }}>
                                        {playlist.name}
                                    </Typography>
                                    <Typography variant="caption" color="textSecondary">
                                        歌曲数：{playlist.songCount}
                                    </Typography>
                                </Box>
                            ))
                        ) : (
                            <Typography variant="body2" color="textSecondary">暂无创建的歌单</Typography>
                        )}
                    </Box>
                    <Divider sx={{ my: 2 }} />

                    {/* 收藏的歌单 */}
                    <Typography variant="h6" sx={{ mb: 2 }}>
                        收藏的歌单
                    </Typography>
                    <Box
                        sx={{
                            display: "flex",
                            overflowX: "auto", // 横向滚动条
                            gap: 2,
                        }}
                    >
                        {user.favoritePlaylists && user.favoritePlaylists.length > 0 ? (
                            user.favoritePlaylists.map((playlist) => (
                                <Box
                                    key={playlist.id}
                                    sx={{
                                        minWidth: 120,
                                        textAlign: "center",
                                    }}
                                >
                                    <Avatar
                                        // src={playlist.coverUrl}
                                        src={`http://${Settings.Server_Host}:9000/playlistpicture/Playlist-Pic-x1024/${playlist.coverUrl}`}

                                        alt={playlist.name}
                                        sx={{
                                            width: 80,
                                            height: 80,
                                            margin: "0 auto",
                                        }}
                                    />
                                    <Typography variant="body2" sx={{
                                        mt: 1,
                                        whiteSpace: "nowrap", // 禁止换行
                                        overflow: "hidden",   // 隐藏超出部分
                                        textOverflow: "ellipsis", // 超出显示省略号
                                        width: "100%",        // 需要设置宽度
                                    }}>
                                        {playlist.name}
                                    </Typography>
                                    <Typography variant="caption" color="textSecondary">
                                        歌曲数：{playlist.songCount}
                                    </Typography>
                                </Box>
                            ))
                        ) : (
                            <Typography variant="body2" color="textSecondary">暂无收藏的歌单</Typography>
                        )}
                    </Box>
                </Box>



            </Box>
        </motion.div>
    );
};

export default UserInfoModal;
