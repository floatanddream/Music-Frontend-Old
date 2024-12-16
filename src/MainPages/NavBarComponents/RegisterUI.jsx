import React, { useState } from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import { Button } from "@mui/material";

function RegisterUI() {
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
    // 注册逻辑保持不变
  };

  return (
    <div className="form-container">
      <Box
        component="form"
        sx={{
          "& .MuiTextField-root": { m: 1 },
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
        >
          注册
        </Button>
      </Box>
    </div>
  );
}

export default RegisterUI;
