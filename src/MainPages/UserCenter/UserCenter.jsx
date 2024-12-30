import React from "react";
import { Box, Avatar, Typography, Button, Divider, IconButton } from "@mui/material";
import { motion } from "framer-motion";
import { useUser } from "../../WebMisc/UserProvider";
import { useAlert } from "../../WebMisc/AlertProvider";
import { Settings } from "../../WebMisc/Setting";
import { PlayCircle } from "@mui/icons-material";
import { usePlayer } from "../../WebMisc/PlayerProvider";
import { useNavigate } from "react-router-dom";
const UserCenter = ({ user, isOpen, onClose }) => {
    const navigate = useNavigate();
    const { showAlert } = useAlert();
    const { logout, isLoggedIn } = useUser();
    const { addToPlaylist } = usePlayer();
    // 在声明函数组件时添加一个useState钩子来追踪全屏状态
    const [isFullscreen, setIsFullscreen] = React.useState(false);

    // 全屏切换函数
    const toggleFullscreen = () => {
        if (!isFullscreen) {
            if (document.documentElement.requestFullscreen) {
                document.documentElement.requestFullscreen();
            } else if (document.documentElement.webkitRequestFullscreen) { /* Safari */
                document.documentElement.webkitRequestFullscreen();
            } else if (document.documentElement.msRequestFullscreen) { /* IE11 */
                document.documentElement.msRequestFullscreen();
            }
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
            } else if (document.webkitExitFullscreen) { /* Safari */
                document.webkitExitFullscreen();
            } else if (document.msExitFullscreen) { /* IE11 */
                document.msExitFullscreen();
            }
        }
        setIsFullscreen(!isFullscreen);
    };
    if (!isOpen) return null;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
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
                    height: "70%", // 限制弹窗高度
                    overflow: "hidden", // 隐藏超出部分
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
                                boxSizing: "border-box", // 使边框不影响元素的实际尺寸
                                borderRadius: "50%", // 确保头像是圆形
                                transition: "transform 0.3s ease, box-shadow 0.3s ease", // 平滑过渡效果
                                "&:hover": {
                                    boxShadow: "0 8px 15px rgba(0, 0, 0, 0.4)", // 景深效果
                                    transform: "translateX(-50%) scale(1.2)",
                                },
                            }}
                        />
                    </Box>
                    {/* 用户基本信息 */}
                    <Typography variant="h6" sx={{ padding: "10px" }}>{user.userInfo.username || "未知用户"}</Typography>
                    <Typography variant="body2" color="textSecondary">
                        邮箱：{user.userInfo.email || "未绑定"}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                        等级：{user.userInfo.userLevel || "未知"}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                        生日：{user.userInfo.birthDate || "未提供"}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                        性别：{user.userInfo.userSex || "未提供"}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                        会员等级：{user.userInfo.membershipLevel || "免费"}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                        地区：{user.userInfo.locationArea || "未提供"}
                    </Typography>
                    {/* 按钮 */}
                    <Button onClick={onClose} variant="contained" color="primary" sx={{ mt: 2 }}>
                        关闭
                    </Button>
                    {/* 全屏 */}
                    <Button onClick={toggleFullscreen } variant="contained" color="primary" sx={{ mt: 2 }}>
                        全屏
                    </Button>
                    <Button onClick={() => { onClose(); navigate(`userprofile?id=${user.userInfo.userId}`) }} variant="contained" color="primary" sx={{ mt: 2 }}>
                        跳转至用户中心
                    </Button>
                    
                    {isLoggedIn && (
                        <Button
                            onClick={() => {
                                onClose();
                                logout();
                                showAlert("success", "注销成功！");
                            }}
                            variant="contained"
                            color="secondary"
                            sx={{ mt: 2 }}
                        >
                            注销
                        </Button>
                    )}
                </Box>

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
                            overflow: "visible"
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
                                    {/* 包裹头像和覆盖层 */}
                                    {/* 包裹头像和覆盖层 */}
                                    <Box
                                        sx={{
                                            position: "relative", // 父容器设置相对定位
                                            width: 80,
                                            height: 80,
                                            margin: "0 auto",

                                            cursor: "pointer",
                                            "&:hover .play-overlay": {
                                                opacity: 1, // 鼠标悬浮时显示覆盖层
                                            },
                                        }}
                                    >
                                        {/* 图片头像 */}
                                        <IconButton
                                            sx={{
                                                position: "relative", // 确保子元素定位基于此

                                                "&:hover .playBtn": {
                                                    opacity: 0.5, // 鼠标悬浮时显示播放按钮

                                                },
                                            }}
                                        >
                                            <Avatar
                                                src={`http://${Settings.Server_Host}:9000/songpicture/Songs-Pic-x1024/${song.picFilename}`}
                                                alt={song.title}
                                                sx={{
                                                    width: "100%",
                                                    height: "100%",
                                                    border: "3px solid rgba(255, 255, 255, 0.5)", // 半透明边框
                                                    boxSizing: "border-box",
                                                    borderRadius: "50%", // 圆形头像
                                                    transition: "transform 0.3s ease, box-shadow 0.3s ease",
                                                    "&:hover": {
                                                        transform: "scale(1.3)", // 悬浮放大效果
                                                        boxShadow: "0 8px 15px rgba(0, 0, 0, 0.4)",
                                                    },
                                                }}
                                                onClick={() => {
                                                    addToPlaylist(song.songId);
                                                }}
                                            />
                                            <PlayCircle
                                                className="playBtn"
                                                sx={{

                                                    height: "calc(100% - 20px)",
                                                    zIndex: 11,
                                                    position: "absolute",
                                                    top: "50%",
                                                    left: "50%",
                                                    transform: "translate(-50%, -50%)", // 居中对齐
                                                    fontSize: 40,
                                                    color: "white", // 播放按钮颜色
                                                    pointerEvents: "none", // 确保点击事件生效
                                                    opacity: 0, // 默认隐藏
                                                    transition: "opacity 0.3s ease",
                                                }}
                                            />
                                        </IconButton>


                                    </Box>


                                    {/* 歌曲标题 */}
                                    <Typography
                                        variant="body2"
                                        sx={{
                                            mt: 1,
                                            whiteSpace: "nowrap", // 禁止换行
                                            overflow: "hidden", // 隐藏超出部分
                                            textOverflow: "ellipsis", // 超出显示省略号
                                            width: "100%", // 限制最大宽度
                                        }}
                                    >
                                        {song.title}
                                    </Typography>
                                    {/* 歌手 */}
                                    <Typography
                                        variant="inherit"
                                        color="textSecondary"
                                        sx={{
                                            fontSize: "12px",
                                            mt: 1,
                                            whiteSpace: "nowrap",
                                            overflow: "hidden",
                                            textOverflow: "ellipsis",
                                            width: "100%",
                                        }}
                                    >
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

export default UserCenter;
