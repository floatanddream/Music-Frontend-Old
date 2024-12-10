import React from "react";
import { Box, Typography, Avatar, Divider, List, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import SongListShow from "../MiscCompoents/SongListShow";
import { useUser } from "../../WebMisc/UserProvider";
import { Settings } from "../../WebMisc/Setting";
function MyFavoriteSongs() {
  const {user} =useUser();

  const navigate = useNavigate();

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 800,
        margin: "0 auto",
        padding: 3,
        backgroundColor: "rgba(255, 255, 255, 0.1)",
        backdropFilter: "blur(10px)",
        borderRadius: "10px",
        boxShadow: "0 4px 10px rgba(0, 0, 0, 0.3)",
      }}
    >
      {/* 返回按钮 */}
      <Button
        variant="contained"
        color="primary"
        sx={{ marginBottom: 2 }}
        onClick={() => navigate("/")} // 返回首页
      >
        返回首页
      </Button>

      {/* 用户信息 */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          marginBottom: 3,
        }}
      >
        <Avatar
          src={`http://${Settings.Server_Host}:9000/userpicture/User-Pic-x1024/${user?.userInfo.profilePicUrl}`}
          alt={user?.userInfo.username}
          sx={{
            width: 64,
            height: 64,
            marginRight: 2,
            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.2)",
          }}
        />
        <Box>
          <Typography
            variant="h5"
            sx={{ color: "#fff", fontWeight: "bold", marginBottom: 0.5 }}
          >
            我喜欢的歌
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{ color: "#aaa" }}
          >{`${user?.userInfo.username}`}</Typography>
          <Typography variant="body2" sx={{ color: "#ddd" }}>
            注册时间: {user?.userInfo.createdAt}
          </Typography>
        </Box>
      </Box>

      <Divider
        sx={{
          borderColor: "rgba(255, 255, 255, 0.2)",
          marginBottom: 2,
        }}
      />

      {/* 歌曲列表 */}
      <List sx={{ padding: 0 }}>
        <SongListShow SongData={user?.likedSongs} />
      </List>
    </Box>
  );
}

export default MyFavoriteSongs;
