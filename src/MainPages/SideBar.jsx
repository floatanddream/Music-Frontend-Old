import { useUser } from "../WebMisc/UserProvider";
import "./MainPages.css";
import { Link } from "react-router-dom"; // 引入 Outlet
import { useState } from "react";
import "./CSS/SideBar.css"

import { Settings } from "../WebMisc/Setting";
import { List, ListItem, ListItemText, ListItemIcon, Collapse, Drawer, Avatar, Box, Typography } from "@mui/material";
import { ExpandLess, ExpandMore, Home, Star, PlaylistAdd, History, Add } from "@mui/icons-material";
import { useDialog } from "../WebMisc/DialogProvider";
import CreatePlaylistDialog from "./Playlist/CreatePlaylistDialog";
export default function SideBar() {
    const { user } = useUser();
    const [isCreatedExpanded, setCreatedExpanded] = useState(false);
    const [isCollectedExpanded, setCollectedExpanded] = useState(false);
    const { openDialog, closeDialog } = useDialog();


    const handleOpenCreatePlaylistDialog = () => {
        openDialog(
            <CreatePlaylistDialog onClose={closeDialog} />
        );
    };

    // 如果用户数据加载失败或为空
    if (!user) {
        return (
            <Drawer
                variant="permanent"
                sx={{
                    width: 240,
                    flexShrink: 0,
                    "& .MuiDrawer-paper": {
                        width: 240,
                        boxSizing: "border-box",
                        backgroundColor: "#17171a",
                        color: "white",
                    },
                }}
            >
            <Box
                    sx={{
                        position: "sticky", // 保证内容固定在顶部
                        top: 0,
                        zIndex: 2,
                        padding: "20px",
                        textAlign: "center",
                        backgroundColor: "#17171a", // 避免滚动时背景重叠
                    }}
                >
                    <Avatar
                        sx={{ width: 60, height: 60, margin: "0 auto", bgcolor: "#444" }}
                        src={'https://p1.music.126.net/lE3-1vHK8_nSjimh9WEQKw==/109951168848074408.jpg' || ""}

                    />
                    <Typography variant="h6" color="white" sx={{ mt: 1 }}>
                        ToxicGB音乐
                    </Typography>
                </Box>
                <Box sx={{ padding: "20px", textAlign: "center" }}>
                    <Typography variant="h6" color="white">
                        无法加载用户信息
                    </Typography>
                </Box>
            </Drawer>
        );
    }

    return (
        <>
            <Drawer
                variant="permanent"
                sx={{
                    width: 240,
                    flexShrink: 0,
                    "& .MuiDrawer-paper": {
                        width: 240,
                        boxSizing: "border-box",
                        backgroundColor: "#17171a",
                        color: "white",
                    },
                }}
            >
                <Box
                    sx={{
                        position: "sticky", // 保证内容固定在顶部
                        top: 0,
                        zIndex: 2,
                        padding: "20px",
                        textAlign: "center",
                        backgroundColor: "#17171a", // 避免滚动时背景重叠
                    }}
                >
                    <Avatar
                        sx={{ width: 60, height: 60, margin: "0 auto", bgcolor: "#444" }}
                        src={'https://p1.music.126.net/lE3-1vHK8_nSjimh9WEQKw==/109951168848074408.jpg' || ""}

                    />
                    <Typography variant="h6" color="white" sx={{ mt: 1 }}>
                        ToxicGB音乐
                    </Typography>
                </Box>

                <List>
                    {/* 首页 */}
                    <ListItem button component={Link} to="/">
                        <ListItemIcon>
                            <Home sx={{ color: "white" }} />
                        </ListItemIcon>
                        <ListItemText primary="首页" />
                    </ListItem>



                    {/* 我的 */}
                    <ListItem button component={Link} to="/my-love">
                        <ListItemIcon>
                            <PlaylistAdd sx={{ color: "white" }} bu />
                        </ListItemIcon>
                        <ListItemText primary="我喜欢的歌" />
                    </ListItem>

                    {/* 播放历史 */}
                    <ListItem button component={Link} to="/history">
                        <ListItemIcon>
                            <History sx={{ color: "white" }} />
                        </ListItemIcon>
                        <ListItemText primary="我的历史" />
                    </ListItem>

                    {/* 创建的歌单 */}
                    <ListItem button onClick={() => setCreatedExpanded(!isCreatedExpanded)}>
                        <ListItemText primary="创建的歌单" />
                        {isCreatedExpanded ? <ExpandLess /> : <ExpandMore />}
                    </ListItem>
                    <Collapse in={isCreatedExpanded} timeout="auto" unmountOnExit>
                        <List component="div" disablePadding>
                            {/* 创建新歌单 */}
                            <ListItem
                                button
                                onClick={() => handleOpenCreatePlaylistDialog()}
                                key={'Create'}

                                sx={{ pl: 4,cursor:"pointer" }}

                            >
                                <ListItemIcon>
                                    <Avatar
                                        sx={{ width: 30, height: 30, bgcolor: 'primary.main' }}
                                    >
                                        <Add></Add>
                                    </Avatar>
                                </ListItemIcon>
                                <ListItemText primary='创建新歌单' />
                            </ListItem>
                            {/* 用户已有歌单 */}
                            {user.createdPlaylists.map((playlist) => (
                                <ListItem
                                    key={playlist.playlistId}
                                    button
                                    component={Link}
                                    to={`/playlist?id=${playlist.playlistId}`}
                                    sx={{ pl: 4 }}
                                >
                                    <ListItemIcon>
                                        <Avatar
                                            src={
                                                playlist.coverUrl
                                                    ? `http://${Settings.Server_Host}:9000/playlistpicture/Playlist-Pic-x1024/${playlist.coverUrl}`
                                                    : "https://via.placeholder.com/40"
                                            }
                                            alt={playlist.name}
                                            sx={{ width: 30, height: 30 }}
                                        />
                                    </ListItemIcon>
                                    <ListItemText primary={playlist.name} />
                                </ListItem>
                            ))}
                        </List>
                    </Collapse>


                    {/* 收藏的歌单 */}
                    <ListItem button onClick={() => setCollectedExpanded(!isCollectedExpanded)}>
                        <ListItemText primary="收藏的歌单" />
                        {isCollectedExpanded ? <ExpandLess /> : <ExpandMore />}
                    </ListItem>
                    <Collapse in={isCollectedExpanded} timeout="auto" unmountOnExit>
                        <List component="div" disablePadding>
                            {user.favoritedPlaylists.map((playlist) => (
                                <ListItem
                                    key={playlist.playlistId}
                                    button
                                    component={Link}
                                    to={`/playlist?id=${playlist.playlistId}`}
                                    sx={{ pl: 4 }}
                                >
                                    <ListItemIcon>
                                        <Avatar
                                            src={
                                                playlist.coverUrl
                                                    ? `http://${Settings.Server_Host}:9000/playlistpicture/Playlist-Pic-x1024/${playlist.coverUrl}`
                                                    : "https://via.placeholder.com/40"
                                            }
                                            alt={playlist.name}
                                            sx={{ width: 30, height: 30 }}
                                        />
                                    </ListItemIcon>
                                    <ListItemText primary={playlist.name} />
                                </ListItem>
                            ))}
                        </List>
                    </Collapse>
                </List>
                <br />
                <br />
                <br />
                <br />
                <br />
                <br />

            </Drawer>
        </>

    );
}