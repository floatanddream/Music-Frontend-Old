import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Avatar,
  Divider,
  List,
  IconButton,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  Button,
} from "@mui/material";
import axios from 'axios';
import { useNavigate, useSearchParams } from "react-router-dom";
import SongListShow from "../MiscCompoents/SongListShow";
import { usePlayer } from "../../WebMisc/PlayerProvider";
import { Settings } from "../../WebMisc/Setting";
import { EditNote, PlayArrow } from "@mui/icons-material";
import { useAlert } from "../../WebMisc/AlertProvider";
import { useUser } from "../../WebMisc/UserProvider";






function PlaylistPage() {
  const { showAlert } = useAlert();
  const { addIdsToPlaylist } = usePlayer();
  const { userCreatedPlaylists } = useUser();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const playlistId = searchParams.get("id");
  const [reFetch, setReFetch] = useState(1);
  const [loading, setLoading] = useState(true); // 加载状态
  const [playlistData, setPlaylistData] = useState(null); // 歌单数据
  const [error, setError] = useState(null); // 错误信息
  const [isEditAble, setIsEditAble] = useState(false); // 是否可编辑

  const [dialogOpen, setDialogOpen] = useState(false); // 控制 Dialog 状态

  useEffect(() => {
    if (!playlistId) {
      setError("歌单 ID 不存在！");
      setLoading(false);
      return;
    }

    // 获取歌单数据
    axios.get(`http://${Settings.Server_Host}:7777/api/playlists/${playlistId}`)
      .then(response => {
        if (response.data.success) {
          setPlaylistData(response.data.data);
        } else {
          setError(`${response.data.errorMsg}:${response.data.errorReason}` || "未知错误");
          showAlert("error", `${response.data.errorMsg}:${response.data.errorReason}`);
        }
      })
      .catch(error => {
        setError("无法连接到服务器，请稍后重试。");
      })
      .finally(() => setLoading(false));
  }, [playlistId, reFetch]);



  useEffect(() => {
    if (userCreatedPlaylists) {
      userCreatedPlaylists.some((playlist) => playlist === Number(playlistId)) ? setIsEditAble(true) : setIsEditAble(false)
    }
 },[userCreatedPlaylists,playlistId])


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

  if (error) {
    return (
      <Box sx={{ textAlign: "center", padding: 4 }}>
        <Typography variant="h6" sx={{ color: "#fff", fontWeight: "bold" }}>
          歌单加载失败
        </Typography>
        <Typography variant="body2" sx={{ color: "#bbb", marginTop: 1 }}>
          {error}
        </Typography>
        <Typography
          variant="body2"
          sx={{
            color: "#bbb",
            marginTop: 1,
            cursor: "pointer",
            textDecoration: "underline",
          }}
          onClick={() => navigate("/")}
        >
          返回首页
        </Typography>
      </Box>
    );
  }

  const { playlist, songs } = playlistData;

  const handleReFetch = () => {
    setReFetch(reFetch + 1);
  }

  return (
    <>
      {/* 歌单信息 */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          marginBottom: 3,
          flexWrap: "wrap",
        }}
      >
        {/* 封面 */}
        <Avatar
          src={`http://${Settings.Server_Host}:9000/playlistpicture/Playlist-Pic-x1024/${playlist.coverUrl}`}
          alt={playlist.name}
          sx={{
            width: 150,
            height: 150,
            border: "2px solid #1db954",
            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.3)",
          }}
        />
        {/* 歌单信息 */}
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
            {playlist.name}
            {/* 检查userCreatedPlaylists是否与playlistId重复 */}
            {isEditAble ? (
              <IconButton onClick={() => navigate(`/playlist/edit?id=${playlistId}`)}>
                <EditNote sx={{ color: "white" }}></EditNote>
              </IconButton>) : null }

          </Typography>
          <Typography
            variant="subtitle1"
            sx={{ color: "#ccc", marginBottom: 0.5 }}
          >
            {playlist.userId}
          </Typography>
          <Typography
            variant="caption"
            sx={{ color: "#bbb" }}
          >
            创建时间: {new Date(playlist.createdAt).toLocaleDateString()}
          </Typography>

          {/* 描述部分 */}
          <Typography
            // variant="caption"
            sx={{
              maxWidth: 300, // 限制最大宽度
              paddingBottom: 1,
              borderRadius: 2,
              color: "#ccc",
              fontSize: "0.9rem",
            }}
          >
            {playlist.description ? (
              <>
                {playlist.description.length > 50 ? (
                  <>
                    {playlist.description.slice(0, 50)}...
                    <Button
                      variant="text"
                      size="small"
                      sx={{ color: "#1db954", textTransform: "none" }}
                      onClick={() => setDialogOpen(true)}
                    >
                      详细
                    </Button>
                  </>
                ) : (
                  playlist.description
                )}
              </>
            ) : (
              "暂无描述"
            )}
          </Typography>

          {/* 播放全部按钮 */}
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
              ":hover": {
                backgroundColor: "#ce1d1d",
              },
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

      {/* 歌曲列表 */}
      <Typography
        variant="h6"
        sx={{ color: "#fff", fontWeight: "bold", marginBottom: 2 }}
      >
        歌曲列表
      </Typography>
      {songs.length > 0 ? (
        <List sx={{ padding: 0 }}>
          <SongListShow SongData={songs} playListID={playlistId} onReFetch={handleReFetch} />
        </List>
      ) : (
        <Typography
          variant="body2"
          sx={{ color: "#ccc", textAlign: "center", marginTop: 2 }}
        >
          歌单内无歌曲。
        </Typography>
      )}

      {/* Dialog 用于显示完整描述 */}
      {/* Dialog 用于显示完整描述 */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)}>
        <DialogTitle>歌单描述</DialogTitle>
        <DialogContent>
          <Typography
            sx={{
              whiteSpace: "pre-wrap", // 保持换行符并允许自动换行
              wordWrap: "break-word", // 防止长单词溢出
              overflowWrap: "break-word", // 避免超长单词超出容器
            }}
          >
            {playlist.description}
          </Typography>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default PlaylistPage;
