import React, { useState } from "react";
import { Box, TextField, Button } from "@mui/material";
import { useAlert } from "../../WebMisc/AlertProvider";
import { useUser } from "../../WebMisc/UserProvider";
import { Settings } from "../../WebMisc/Setting";
import axios from "axios";

function LoginUI({ onClose }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { showAlert } = useAlert();
  const { login } = useUser();

  const handleLogin = async () => {
    try {
      const response = await axios.post(
        `http://${Settings.Server_Host}:7777/api/users/login`,
        { email, passwordHash: password },
        { withCredentials: true }
      );

      const result = response.data;
      if (result.success) {
        const userData = result.data;
        const token = response.headers.get("Authorization");

        login({ ...userData });
        axios.defaults.headers.common["Authorization"] = token;
        localStorage.setItem("authToken", token);

        onClose();
        showAlert("success", `登录成功，欢迎 ${userData.userInfo.username}！`);
      } else {
        showAlert("error", result.errorMsg || "登录失败，请重试！");
      }
    } catch (error) {
      showAlert("error", "网络错误，请稍后重试！");
    }
  };

  return (
    <Box
      component="form"
      sx={{ "& .MuiTextField-root": { mb: 2 }, textAlign: "center" }}
      noValidate
    >
      <h2>登录</h2>
      <TextField
        required
        label="邮箱"
        variant="filled"
        color="success"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        fullWidth
        sx={{ input: { color: "white" }, label: { color: "white" } }}
      />
      <TextField
        label="密码"
        type="password"
        variant="filled"
        color="success"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        fullWidth
        sx={{ input: { color: "white" }, label: { color: "white" } }}
      />
      <Button
        variant="contained"
        color="success"
        onClick={handleLogin}
        sx={{ mt: 2 }}
        fullWidth
      >
        登录
      </Button>
    </Box>
  );
}

export default LoginUI;
