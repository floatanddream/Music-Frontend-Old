import React, { useEffect, useState } from "react";
import { Box, Typography, Avatar, Divider, List, Button, IconButton } from "@mui/material";
import { useNavigate } from "react-router-dom";
import SongListShow from "../MiscCompoents/SongListShow";
import { useUser } from "../../WebMisc/UserProvider";
import { Settings } from "../../WebMisc/Setting";
import formatDate from "../../Utils/formatDate";
import { PlayArrow } from "@mui/icons-material";
import { usePlayer } from "../../WebMisc/PlayerProvider";
import axios from "axios";

function MyPlayHistory() {
  const { user,songHistory } = useUser();
  const { addIdsToPlaylist } = usePlayer();
  const navigate = useNavigate();
  const [songDetails, setSongDetails] = useState([]); // 存储歌曲详细信息



  useEffect(() => {
    if (songHistory?.length > 0) {
      // 请求 API 获取歌曲信息
      const fetchSongDetails = async () => {
        try {
          const response = await axios.get(
            `http://${Settings.Server_Host}:7777/api/songs/${songHistory.join(",")}`
          );
          setSongDetails(response.data.data); // 假设返回的数据是歌曲的详细信息数组
        } catch (error) {
          console.error("获取歌曲信息失败: ", error);
        }
      };

      fetchSongDetails();
    }
  }, [songHistory]);

  return (
    <>
      {/* 用户信息部分 */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          marginBottom: 3,
        }}
      >
      
        <Box
          sx={{
            marginLeft: 3,
            flex: 1,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Typography variant="h5" sx={{ color: "#fff", fontWeight: "bold", marginBottom: 1 }}>
            {user?.userInfo?.username}的播放历史
          </Typography>

        </Box>
      </Box>

      <Divider sx={{ borderColor: "rgba(255, 255, 255, 0.2)", marginBottom: 2 }} />

      {/* 播放历史歌曲列表 */}
      <Typography variant="h6" sx={{ color: "#fff", fontWeight: "bold", marginBottom: 2 }}>
        播放历史
      </Typography>
      <List sx={{ padding: 0 }}>
        <SongListShow SongData={songDetails} />
      </List>
    </>
  );
}

export default MyPlayHistory;
