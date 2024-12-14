import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  List,
  ListItem,
  ListItemText,
  Typography,
  CircularProgress,
  Avatar,
} from "@mui/material";
import { useAlert } from "../../WebMisc/AlertProvider"; // 使用你的提示功能
import { useUser } from "../../WebMisc/UserProvider"; // 假设这里的 useUser 是上下文提供的 Hook
import { Settings } from "../../WebMisc/Setting";
function AddToPlaylistDialog({ open, onClose, songID }) {
  const { showAlert } = useAlert(); // 使用全局提示
  const { user } = useUser(); // 获取用户信息（包括歌单数据）
  const [loading, setLoading] = useState(true); // 加载状态

  // 模拟数据加载
  useEffect(() => {
    if (user?.createdPlaylists) {
      setLoading(false); // 数据加载完成
    } else {
      setLoading(true); // 数据加载中
    }
  }, [user]);

  // 添加歌曲到歌单
  const handleAddSong = (playlistId) => {
    fetch(
      `http://${Settings.Server_Host}:7777/api/playlists/addSong?playlistId=${playlistId}&songId=${songID}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `${localStorage.getItem("authToken")}`,
        },
      }
    )
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          showAlert("success", data.data || "添加成功！");
          onClose(); // 关闭对话框
        } else {
          showAlert("error", "添加失败！"+data.errorMsg);
        }
      })
      .catch(() => {
        showAlert("error", "无法连接到服务器，请稍后重试。");
      });
  };

  return (
    <Dialog open={true} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>添加歌曲到歌单</DialogTitle>
      <DialogContent>
        {loading ? (
          <div style={{ display: "flex", justifyContent: "center", margin: "20px 0" }}>
            <CircularProgress />
          </div>
        ) : user?.createdPlaylists?.length > 0 ? (
          <List>
            {user?.createdPlaylists.map((playlist) => (
              <ListItem
                button
                key={playlist.playlistId}
                onClick={() => handleAddSong(playlist.playlistId)}
              >
                <Avatar
                  src={
                    playlist.coverUrl
                      ? `http://${Settings.Server_Host}:9000/playlistpicture/Playlist-Pic-x1024/${playlist.coverUrl}`
                      : undefined
                  }
                  alt={playlist.name}
                  sx={{ marginRight: 2 }}
                />
                <ListItemText
                  primary={playlist.name}
                  secondary={`创建时间: ${new Date(
                    playlist.createdAt
                  ).toLocaleDateString()}`}
                />
              </ListItem>
            ))}
          </List>
        ) : (
          <Typography color="textSecondary" textAlign="center">
            暂无可用的歌单，请先创建歌单。
          </Typography>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} color="primary">
          取消
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default AddToPlaylistDialog;
