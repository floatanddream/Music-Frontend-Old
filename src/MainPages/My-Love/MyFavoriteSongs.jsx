import React from "react";
import { Box, Typography, Avatar, Divider, List, Button, IconButton } from "@mui/material";
import { useNavigate } from "react-router-dom";
import SongListShow from "../MiscCompoents/SongListShow";
import { useUser } from "../../WebMisc/UserProvider";
import { Settings } from "../../WebMisc/Setting";
import formatDate from "../../Utils/formatDate";
import { PlayArrow } from "@mui/icons-material";
import { usePlayer } from "../../WebMisc/PlayerProvider";
function MyFavoriteSongs() {
  const { user } = useUser();
  const { addIdsToPlaylist } = usePlayer();
  const navigate = useNavigate();


  return (
    <>
      {/* 歌单信息 */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "row", // 头像和用户信息横向排列
          alignItems: "center",
          marginBottom: 3,
        }}
      >
        {/* 头像 */}
        <Avatar
          src={`http://${Settings.Server_Host}:9000/userpicture/User-Pic-x1024/${user?.userInfo.profilePicUrl}`}
          alt={user?.userInfo.username}
          sx={{
            width: 150,
            height: 150,
            border: "2px solid #1db954",
            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.3)",
          }}
        />
        {/* 用户信息和按钮 */}
        <Box
          sx={{
            marginLeft: 3,
            flex: 1,
            display: 'flex',
            flexDirection: 'column', // 改为垂直排列
          }}
        >
          <Typography
            variant="h5"
            sx={{ color: "#fff", fontWeight: "bold", marginBottom: 1 }}
          >
            我喜欢的音乐
          </Typography>
          <Typography
            variant="subtitle1" // 用户名字体
            sx={{ color: "#ccc", marginBottom: 0.5 }}
          >
            用户名: {user?.userInfo.username}
          </Typography>
          <Typography
            variant="caption" // 时间字体更小
            sx={{ color: "#bbb", marginBottom: 2 }}
          >
            创建时间: {
              user?.userInfo.createdAt
                ? formatDate(user?.userInfo.createdAt)
                : user
                  ? "未知"
                  : "加载中..."
            }
          </Typography>

          {/* 播放全部按钮（在时间后） */}
          <IconButton
            variant="contained"
            color="primary"
            onClick={() => {
              const songIds = user?.likedSongs.map((song) => song.songId); 
              addIdsToPlaylist(songIds); 
            }}
            sx={{
              borderRadius: 3,
              width: "15%",
              backgroundColor: "#ce1d1da1", //红色
              color: "#fff",
              fontWeight: "bold",
              textTransform: "none",
              fontSize: "0.9rem",
              boxShadow: "0 4px 6px rgba(0, 0, 0, 0.2)",
              ":hover": {
                backgroundColor: "#ce1d1d",
              },
            }}
          >
            <PlayArrow> </PlayArrow>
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

      {/* 歌曲列表 */}
      <Typography
        variant="h6"
        sx={{
          color: "#fff",
          fontWeight: "bold",
          marginBottom: 2,
        }}
      >
        歌曲列表
      </Typography>
      <List sx={{ padding: 0 }}>
        <SongListShow SongData={user?.likedSongs} />
      </List>
    </>
  );
}

export default MyFavoriteSongs;
