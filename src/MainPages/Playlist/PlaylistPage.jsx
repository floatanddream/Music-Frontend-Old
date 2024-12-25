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
import axios from "axios";
import { useNavigate, useSearchParams } from "react-router-dom";
import SongListShow from "../MiscCompoents/SongListShow";
import { usePlayer } from "../../WebMisc/PlayerProvider";
import { Settings } from "../../WebMisc/Setting";
import { EditNote, PlayArrow, Favorite, FavoriteBorder } from "@mui/icons-material";
import { useAlert } from "../../WebMisc/AlertProvider";
import { useUser } from "../../WebMisc/UserProvider";

function PlaylistPage() {
  const { showAlert } = useAlert();
  const { addIdsToPlaylist } = usePlayer();
  const { userCreatedPlaylists, userfavoritedPlaylists, updateUser } = useUser();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const playlistId = searchParams.get("id");
  const [reFetch, setReFetch] = useState(1);
  const [loading, setLoading] = useState(true);
  const [playlistData, setPlaylistData] = useState(null);
  const [error, setError] = useState(null);
  const [isEditAble, setIsEditAble] = useState(false);
  const [isLiked, setIsLiked] = useState(false); // 是否已收藏
  const [dialogOpen, setDialogOpen] = useState(false);

  // 获取歌单数据
  useEffect(() => {
    if (!playlistId) {
      setError("歌单 ID 不存在！");
      setLoading(false);
      return;
    }

    axios
      .get(`http://${Settings.Server_Host}:7777/api/playlists/${playlistId}`)
      .then((response) => {
        if (response.data.success) {
          setPlaylistData(response.data.data);
        } else {
          setError(response.data.errorMsg || "未知错误");
          showAlert("error", response.data.errorMsg);
        }
      })
      .catch(() => {
        setError("无法连接到服务器，请稍后重试。");
      })
      .finally(() => setLoading(false));
  }, [playlistId, reFetch]);

  // 判断是否为用户创建的歌单
  useEffect(() => {
    if (userCreatedPlaylists) {
      setIsEditAble(userCreatedPlaylists.includes(Number(playlistId)));
    }
  }, [userCreatedPlaylists, playlistId]);

  // 判断是否已收藏
  useEffect(() => {
    if (userfavoritedPlaylists) {
      setIsLiked(userfavoritedPlaylists.includes(Number(playlistId)));
    }
  }, [userfavoritedPlaylists, playlistId]);

  const handleLike = () => {
    axios
      .get(`http://${Settings.Server_Host}:7777/api/playlists/likePlaylist?playlistId=${playlistId}`, {
        headers: {
          Authorization: localStorage.getItem("authToken")
        }
      })
      .then(() => {
        showAlert("success", "收藏成功！");
        setIsLiked(true);
        updateUser();
      })
      .catch(() => {
        showAlert("error", "收藏失败，请稍后重试。");
      });
  };

  const handleUnlike = () => {
    axios
      .get(`http://${Settings.Server_Host}:7777/api/playlists/unlikePlaylist?playlistId=${playlistId}`, {
        headers: {
          Authorization: localStorage.getItem("authToken")
        }
      })
      .then(() => {
        showAlert("success", "取消收藏成功！");

        setIsLiked(false);
        updateUser();
      })
      .catch(() => {
        showAlert("error", "取消收藏失败，请稍后重试。");
      });
  };

  const handleReFetch = () => {
    setReFetch(reFetch + 1);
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

  if (error) {
    return (
      <Box sx={{ textAlign: "center", padding: 4 }}>
        <Typography variant="h6" sx={{ color: "#fff", fontWeight: "bold" }}>
          歌单加载失败
        </Typography>
        <Typography variant="body2" sx={{ color: "#bbb", marginTop: 1 }}>
          {error}
        </Typography>
      </Box>
    );
  }

  const { playlist, songs } = playlistData;

  return (
    <>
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
          src={`http://${Settings.Server_Host}:9000/playlistpicture/Playlist-Pic-x1024/${playlist.coverUrl}`}
          alt={playlist.name}
          sx={{
            width: 150,
            height: 150,
            border: "2px solid #1db954",
          }}
        />
        <Box sx={{ marginLeft: 3, flex: 1 }}>
          <Typography variant="h5" sx={{ color: "#fff", fontWeight: "bold" }}>
            {playlist.name}
            {isEditAble ? (
              <IconButton onClick={() => navigate(`/playlist/edit?id=${playlistId}`)}>
                <EditNote sx={{ color: "white" }} />
              </IconButton>
            ) : isLiked ? (

              <Button
                sx={{ marginLeft: 3 }}
                color="success"
                variant="contained"
                onClick={handleUnlike}
                startIcon={<Favorite sx={{ color: "#f00" }} />}>
                已收藏
              </Button>
            ) : (
              <Button
                sx={{ marginLeft: 3 }}
                color="error"
                variant="contained"
                onClick={handleLike}
                startIcon={<FavoriteBorder sx={{ color: "#ccc" }} />}>
                收藏歌单
              </Button>
            )}
          </Typography>
          <Typography
            onClick={() => navigate(`/userprofile?id=${playlist.basicUserInfoResponse.userId}`)}
            sx={{
              cursor:"pointer",
              fontSize: "0.8rem",
              color: "#ccc",
              display: "flex", // 保证头像和文字在同一行
              alignItems: "center", // 垂直居中对齐
              gap: "0.5rem" // 控制头像和文字的间距
            }}
          >
            <Avatar
              src={`http://${Settings.Server_Host}:9000/userpicture/User-Pic-x1024/${playlist.basicUserInfoResponse.userPicFileName}`}
              sx={{
                width: "1.3em", // 设置为和文字大小一致
                height: "1.3em",
                border: "1px solid #ccc", // 添加边框
              }}
            />
            {playlist.basicUserInfoResponse.userName}
          </Typography>

          <Typography variant="caption" sx={{ color: "#bbb" }}>
            创建时间: {new Date(playlist.createdAt).toLocaleDateString()}
          </Typography>

        </Box>
      </Box>
      <Divider sx={{ borderColor: "rgba(255, 255, 255, 0.2)", marginBottom: 2 }} />
      <Typography variant="h6" sx={{ color: "#fff", fontWeight: "bold", marginBottom: 2 }}>
        歌曲列表
      </Typography>
      {songs.length > 0 ? (
        <List sx={{ padding: 0 }}>
          <SongListShow SongData={songs} playListID={playlistId} onReFetch={handleReFetch} />
        </List>
      ) : (
        <Typography sx={{ color: "#ccc", textAlign: "center", marginTop: 2 }}>
          歌单内无歌曲。
        </Typography>
      )}
    </>
  );
}

export default PlaylistPage;
