import React, { useState } from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import { Button, Typography } from "@mui/material";
import axios from "axios";
import { useAlert } from "../../WebMisc/AlertProvider";
import { Settings } from "../../WebMisc/Setting";


function RegisterUI() {
  const {showAlert} =useAlert();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    passwordHash: "",
  });

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleRegister = async () => {
    const { username, email, passwordHash } = formData;

    // 表单验证
    if (!username || !email || !passwordHash) {
      showAlert("error", "所有字段都是必填的！");
      return;
    }

    try {
      // 发送注册请求
      const response = await axios.post(`http://${Settings.Server_Host}:7777/api/users/register`, {
        username,
        email,
        passwordHash,
      });

      // 根据服务器返回的结果处理
      const { success, errorMsg, data } = response.data;
      if (success) {
        showAlert("success", "注册成功！欢迎加入！");
        setFormData({ username: "", email: "", passwordHash: "" }); // 清空表单
      } else {
        showAlert("error", errorMsg || "注册失败，请稍后再试。");
      }
    } catch (error) {
      // 捕获网络错误或其他异常
      const errorResponse = error.response?.data || {};
      const errorMsg = errorResponse.errorMsg || "发生未知错误，请稍后再试。";
      showAlert("error", errorMsg);
    }
  };

  return (
    <div className="form-container">
      <Box
        component="form"
        sx={{
          "& .MuiTextField-root": { m: 1 },
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
        noValidate
        autoComplete="off"
      >
        <h2>注册</h2>
        <TextField
          required
          id="username"
          label="用户名"
          variant="filled"
          className="form-input"
          value={formData.username}
          onChange={handleInputChange}
        />
        <TextField
          required
          id="email"
          label="邮箱"
          variant="filled"
          className="form-input"
          value={formData.email}
          onChange={handleInputChange}
        />
        <TextField
          id="passwordHash"
          label="密码"
          type="password"
          variant="filled"
          className="form-input"
          value={formData.passwordHash}
          onChange={handleInputChange}
        />
        <Button
          variant="contained"
          color="success"
          onClick={handleRegister}
          className="submit-button"
          sx={{ marginTop: 2 }}
        >
          注册
        </Button>
      </Box>
    </div>
  );
}

export default RegisterUI;
