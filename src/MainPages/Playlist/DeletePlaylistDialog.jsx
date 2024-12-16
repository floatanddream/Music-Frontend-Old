import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  CircularProgress,
  Typography,
} from "@mui/material";
import axios from "axios";
import { useAlert } from "../../WebMisc/AlertProvider"; // 使用你的全局提示功能
import { Settings } from "../../WebMisc/Setting"; // 服务器地址配置
import { useUser } from "../../WebMisc/UserProvider";
function DeletePlaylistDialog({ open, onClose, playlistId, playlistName,navigate }) {
  const { showAlert } = useAlert(); // 全局提示功能
  const [loading, setLoading] = useState(false); // 加载状态
  const { updateUser } = useUser();
  // 删除歌单的请求
  const handleDeletePlaylist = () => {
    const authToken = localStorage.getItem("authToken");
    const url = `http://${Settings.Server_Host}:7777/api/playlists/delete/${playlistId}`;

    setLoading(true); // 开始加载
    axios
      .delete(url, {
        headers: {
          "Content-Type": "application/json",
          Authorization: authToken,
        },
      })
      .then((response) => {
        const data = response.data;
        if (data.success) {
          showAlert("success", "歌单已成功删除！");
          onClose(); // 关闭对话框
          updateUser(); // 更新用户信息
          navigate("/"); // 跳转
        } else {
          showAlert("error", "删除失败：" + data.errorMsg);
        }
      })
      .catch((error) => {
        showAlert("error", "网络错误，无法连接到服务器！");
      })
      .finally(() => {
        setLoading(false); // 结束加载状态
      });
  };

  return (
    <Dialog open={true} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle>删除歌单</DialogTitle>
      <DialogContent>
        {loading ? (
          <div style={{ display: "flex", justifyContent: "center", margin: "20px 0" }}>
            <CircularProgress />
          </div>
        ) : (
          <Typography variant="body1">
            确定要删除歌单 <strong>{playlistName}</strong> 吗？删除后无法恢复！
          </Typography>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={loading}>
          取消
        </Button>
        <Button
          onClick={handleDeletePlaylist}
          color="error"
          variant="contained"
          disabled={loading}
        >
          {loading ? <CircularProgress size={20} color="inherit" /> : "删除"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default DeletePlaylistDialog;
