import React, { useEffect, useState } from "react";
import {
    Box,
    Typography,
    Avatar,
    Divider,

    Button,
    ButtonGroup,
    IconButton,
    CircularProgress,
} from "@mui/material";
import { PlayArrow, Male, Female,EditNote } from "@mui/icons-material";
import { useSearchParams,useNavigate } from "react-router-dom";
import SongListShow from "../MiscCompoents/SongListShow";
import { Settings } from "../../WebMisc/Setting";
import AlbumGrid from "../MiscCompoents/AlbumGrid";
import { usePlayer } from "../../WebMisc/PlayerProvider";
import { useAlert } from "../../WebMisc/AlertProvider";
import axios from "axios";
import SongGrid from "../MiscCompoents/SongGrid";
import PlaylistGrid from "../MiscCompoents/PlaylistGrid";
import { useUser } from "../../WebMisc/UserProvider";





const UserProfilePage= () => {
    const [searchParams] = useSearchParams();
    const userId = searchParams.get("id");

    const [userInfo, setUserInfo] = useState({});
    const [likedSongs, setLikedSongs] = useState([]);
    const [createdPlaylists, setCreatedPlaylists] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState("likedSongs"); // 用于管理当前展示内容
    const { addIdsToPlaylist } = usePlayer();
    const { showAlert } = useAlert();
    const {user} =useUser();
    const [isEditAble, setIsEditAble] = useState(false);
    const navigate =useNavigate();
    
    useEffect(() =>{
        user?.userInfo.userId === Number(userId) ? setIsEditAble(true): setIsEditAble(false);
    },[])

    // 获取用户信息数据
    useEffect(() => {
        const fetchUserData = async () => {
            setLoading(true);
            try {
                const response = await axios.get(
                    `http://${Settings.Server_Host}:7777/api/users/getinfo/${userId}`
                );
                const data = response.data;
                if (data.success) {
                    setUserInfo(data.data.userInfo);
                    setLikedSongs(data.data.likedSongs);
                    setCreatedPlaylists(data.data.createdPlaylists);
                } else {
                    showAlert(
                        "error",
                        "获取用户信息失败: " + data.errorMsg + data.errorReason
                    );
                }
            } catch (error) {
                showAlert("error", "获取用户信息失败: " + error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchUserData();
    }, [userId]);

    const handleTabChange = (tab) => {
        setActiveTab(tab);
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
                <CircularProgress color="primary" />
            </Box>
        );
    }

    return (
        <>
            {/* 个人信息部分 */}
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
                    src={
                        userInfo.profilePicUrl
                            ? `http://${Settings.Server_Host}:9000/userpicture/User-Pic-x1024/${userInfo.profilePicUrl}`
                            : undefined
                    }
                    alt={userInfo.username}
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
                        {userInfo.username}
                        {isEditAble ? (
              <IconButton onClick={() => navigate(`/userprofile/edit?id=${userId}`)}>
                <EditNote sx={{ color: "white" }}></EditNote>
              </IconButton>) : null }
                    </Typography>
                    <Typography variant="body2" sx={{ color: "#bbb" }}>
                        等级: {userInfo.userLevel} 
                    </Typography>
                    <Box sx={{ display: "flex", alignItems: "center", marginTop: 1 }}>
                        {userInfo.userSex === "Male" ? (
                            <Male sx={{ color: "#42a5f5", marginRight: 1 }} />
                        ) : (
                            <Female sx={{ color: "#ec407a", marginRight: 1 }} />
                        )}
                        <Typography variant="body2" sx={{ color: "#ccc" }}>
                            {userInfo.locationArea || "未知地区"}
                        </Typography>
                    </Box>
                    <Typography
                        sx={{
                            maxWidth: 300,
                            marginTop: 1,
                            color: "#ccc",
                            fontSize: "0.9rem",
                        }}
                    >
                        简介: {userInfo.bio || "暂无简介"}
                    </Typography>
                </Box>
            </Box>

            <Divider
                sx={{
                    borderColor: "rgba(255, 255, 255, 0.2)",
                    marginBottom: 2,
                }}
            />

            {/* 按钮组 */}
            <ButtonGroup variant="contained" aria-label="Basic button group">
                <Button onClick={() => handleTabChange("likedSongs")}>
                    喜欢的歌曲
                </Button>
                <Button onClick={() => handleTabChange("createdPlaylists")}>
                    创建的歌单
                </Button>
            </ButtonGroup>
            <br />
            <br />

            {/* 内容展示 */}
            {activeTab === "likedSongs" && (
                <>
                    <Typography
                        variant="h6"
                        sx={{
                            color: "#fff",
                            fontWeight: "bold",
                            marginBottom: 2,
                        }}
                    >
                        喜欢的歌曲({likedSongs.length})
                    </Typography>
                    {/* <SongListShow SongData={likedSongs} /> */}
                    {likedSongs.length > 0 ? (
                        
                            

                            <SongGrid songs={likedSongs} />
                        
                    ) : (
                        <Typography sx={{ color: "#ccc" }}>
                            你还没有喜欢的歌曲。
                        </Typography>
                    )}
                </>
            )}
            {activeTab === "createdPlaylists" && (
                <>
                    <Typography
                        variant="h6"
                        sx={{
                            color: "#fff",
                            fontWeight: "bold",
                            marginBottom: 2,
                        }}
                    >
                        创建的歌单({createdPlaylists.length})
                    </Typography>
                    {createdPlaylists.length > 0 ? (
                        <PlaylistGrid playlists={createdPlaylists} />
                    ) : (
                        <Typography sx={{ color: "#ccc" }}>
                            你还没有创建任何歌单。
                        </Typography>
                    )}
                </>
            )}
        </>
    );
};

export default UserProfilePage;
