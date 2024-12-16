import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  CircularProgress,
} from "@mui/material";
import { useAlert } from "../../WebMisc/AlertProvider"; // 使用你的提示功能
import { Settings } from "../../WebMisc/Setting";
import axios from "axios";
import { useUser } from "../../WebMisc/UserProvider";

function CreatePlaylistDialog({ open, onClose }) {
    const {updateUser} = useUser();
  const { showAlert } = useAlert(); // 提示功能
  const [name, setName] = useState(""); // 歌单标题
  const [loading, setLoading] = useState(false); // 加载状态

  // 提交创建歌单请求
  const handleCreatePlaylist = () => {
    if (!name.trim()) {
      showAlert("error", "歌单标题不能为空！");
      return;
    }

    const authToken = localStorage.getItem("authToken");
    const url = `http://${Settings.Server_Host}:7777/api/playlists/create`;

    setLoading(true); // 开始加载
    axios
      .post(
        url,
        { name },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: authToken,
          },
        }
      )
      .then((response) => {
        const data = response.data;
        if (data.success) {
          showAlert("success", data.data || "歌单创建成功！");
          setName(""); // 清空输入框
          onClose(); // 关闭对话框
          updateUser();
        } else {
          showAlert("error", "歌单创建失败！" + data.errorMsg);
        }
      })
      .catch((error) => {
        showAlert("error", "网络错误，请稍后重试！");
      })
      .finally(() => {
        setLoading(false); // 结束加载状态
      });
  };

  return (
    <Dialog open={true} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>创建歌单</DialogTitle>
      <DialogContent>
        <TextField
          label="歌单标题"
          variant="outlined"
          fullWidth
          value={name}
          onChange={(e) => setName(e.target.value)}
          disabled={loading}
          sx={{
            marginTop: 2,
            backgroundColor: "rgba(255, 255, 255, 0.1)", // 浅透明背景
            borderRadius: 1,
            
          }}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={loading}>
          取消
        </Button>
        <Button
          onClick={handleCreatePlaylist}
          color="primary"
          variant="contained"
          disabled={loading}
        >
          {loading ? <CircularProgress size={20} color="inherit" /> : "创建"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default CreatePlaylistDialog;
