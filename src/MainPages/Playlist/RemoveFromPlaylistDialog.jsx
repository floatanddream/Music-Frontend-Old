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
import { useAlert } from "../../WebMisc/AlertProvider"; // 使用你的提示功能
import { Settings } from "../../WebMisc/Setting";
import axios from 'axios';

function RemoveFromPlaylistDialog({ open, onClose, songID, playlistId,onReFetch }) {
  const { showAlert } = useAlert(); // 使用全局提示
  const [loading, setLoading] = useState(false); // 加载状态

  // 删除歌曲从歌单
  const handleRemoveSong = () => {
    setLoading(true); // 开始加载
    const authToken = localStorage.getItem("authToken");
    const url = `http://${Settings.Server_Host}:7777/api/playlists/removeSong?playlistId=${playlistId}&songId=${songID}`;

    axios.delete(url, {
      headers: {
        "Content-Type": "application/json",
        Authorization: authToken,
      },
    })
    .then(response => {
      const data = response.data;
      setLoading(false); // 结束加载
      if (data.success) {
        showAlert("success", data.data || "删除成功！");
        onClose(); // 关闭对话框
        onReFetch();
      } else {
        showAlert("error", "删除失败！" + data.errorMsg);
      }
    })
    .catch(error => {
      setLoading(false); // 结束加载
      showAlert("error", "无法连接到服务器，请稍后重试。");
    });
  };

  return (
    <Dialog open={true} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>从歌单中删除歌曲</DialogTitle>
      <DialogContent>
        {loading ? (
          <div style={{ display: "flex", justifyContent: "center", margin: "20px 0" }}>
            <CircularProgress />
          </div>
        ) : (
          <Typography color="textSecondary" textAlign="center">
            确定要从歌单中删除这首歌曲吗？
          </Typography>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} variant="contained" color="success">
          取消
        </Button>
        <Button
          onClick={handleRemoveSong}
          color="error"
          variant="contained"
          disabled={loading} // 删除过程中禁用按钮
        >
          删除
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default RemoveFromPlaylistDialog;
