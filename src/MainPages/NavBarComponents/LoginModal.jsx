import React,{ useState, useEffect } from "react";
import { motion, AnimatePresence, transform } from "framer-motion";
import "./LoginModal.css";
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import { Button } from "@mui/material";
import CloseIcon from '@mui/icons-material/Close';
import ButtonGroup from '@mui/material/ButtonGroup';
import axios from "axios";
import {useAlert} from "../../WebMisc/AlertProvider"
import { useUser } from "../../WebMisc/UserProvider";
import { Settings } from "../../WebMisc/Setting";

function LoginUI({onClose}) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const { showAlert } = useAlert(); // 获取通知方法
    const { login } = useUser(); // 获取全局用户上下文方法
  
    const handleLogin = async () => {
      try {
        const response = await axios.post(`http://${Settings.Server_Host}:7777/api/users/login`, {
          email,
          passwordHash: password, // API 需要的字段
        },{withCredentials: true});
  
        const result = response.data;
        if (result.success) {
                // 登录成功：提取用户信息和 Token
                const userData = result.data;
                const token = response.headers.get("Authorization"); // 提取 Authorization Header
                // console.log(token);
                // 更新全局状态
                login({ ...userData, token });
                
                // 将 Token 保存到 axios 默认头部
                axios.defaults.headers.common["Authorization"] = token;
                
                // 可选：将 Token 保存到 localStorage/sessionStorage
                localStorage.setItem("authToken", token);
                onClose();
        
                showAlert("success", `登录成功，欢迎 ${userData.userInfo.username}！`);
        } else {
          // 登录失败：显示错误信息
          showAlert("error", result.errorMsg || "登录失败，请重试！");
        }
      } catch (error) {
        // 网络错误或其他异常
        showAlert("error", "网络错误，请稍后重试！");
      }
    };
  
    return (
      <div>
        <Box
          component="form"
          sx={{ "& .MuiTextField-root": { m: 1 } }}
          noValidate
          autoComplete="off"
        >
          <h2>登录</h2>
  
          {/* 邮箱输入框 */}
          <TextField
            required
            id="email-input"
            label="邮箱"
            variant="filled"
            className="User-Input"
            color="success"
            sx={{
              input: { color: "white" },
              label: { color: "white" },
            }}
            value={email}
            onChange={(e) => setEmail(e.target.value)} // 绑定输入值
          />
  
          {/* 密码输入框 */}
          <TextField
            id="password-input"
            label="密码"
            type="password"
            autoComplete="current-password"
            variant="filled"
            className="User-Input"
            color="success"
            sx={{
              input: { color: "white" },
              label: { color: "white" },
            }}
            value={password}
            onChange={(e) => setPassword(e.target.value)} // 绑定输入值
          />
  
          {/* 登录按钮 */}
          <Button variant="contained" color="success" onClick={handleLogin}>
            登录
          </Button>
        </Box>
      </div>
    );
  }
  

//注册
function Register() {
    const { showAlert } = useAlert();


    const [formData, setFormData] = useState({
        username: "",
        email: "",
        passwordHash: "",
      });
    
      const [responseMessage, setResponseMessage] = useState("");
    
      // 更新表单输入值
      const handleInputChange = (e) => {
        const { id, value } = e.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
      };
    
      // 提交注册请求
      const handleRegister = async () => {
        try {
          const response = await axios.post(`http://${Settings.Server_Host}:7777/api/users/register`, formData);
          const data = response.data;
    
          if (data.success) {

            // 存储用户数据或跳转页面
            console.log("注册成功，用户信息:", data.data);
            showAlert('success', `${data.data.username} 注册成功`);
          } else {
            console.error("注册失败，错误信息:", data.errorMsg);
            showAlert('error', `注册失败！${data.errorMsg}`);
          }
        } catch (error) {
          console.error("注册错误:", error);
          showAlert('error', `注册失败！${error}`);
          
        }
      };
    
      return (
        <div>
          <Box
            component="form"
            sx={{ "& .MuiTextField-root": { m: 1 } }}
            noValidate
            autoComplete="off"
          >
            <h2>注册</h2>
    
            <TextField
              required
              id="username"
              label="用户名"
              variant="filled"
              className="User-Input"
              color="success"
              value={formData.username}
              onChange={handleInputChange}
              sx={{
                input: { color: "white" },
                label: { color: "white" },
              }}
            />
            <TextField
              required
              id="email"
              label="邮箱"
              variant="filled"
              className="User-Input"
              color="success"
              value={formData.email}
              onChange={handleInputChange}
              sx={{
                input: { color: "white" },
                label: { color: "white" },
              }}
            />
            <TextField
              id="passwordHash"
              label="密码"
              type="password"
              autoComplete="current-password"
              variant="filled"
              className="User-Input"
              color="success"
              value={formData.passwordHash}
              onChange={handleInputChange}
              sx={{
                input: { color: "white" },
                label: { color: "white" },
              }}
            />
            <Button
              variant="contained"
              color="success"
              onClick={handleRegister}
              style={{ marginTop: "10px" }}
            >
              注册
            </Button>
          </Box>
        </div>
      );
}

// 动画配置
const animations = {
    initial: { opacity: 0, scale: 0.9 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.9,transform: "translateX(-2%) translateY(-2%)"},
    transition: { duration: 0.2 },
};


function LoginModal({ isVisible, onClose }) {
    if (!isVisible) return null;

    const [selectedOption, setSelectedOption] = React.useState("login");

    const handleOptionChange = (value) => {
        setSelectedOption(value);
    }



    return (
        <div className="modal-overlay">
            <motion.div
                className="modal-content"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
            >
                <ButtonGroup variant="contained" aria-label="Basic button group" color="success">
                    <Button onClick={() => handleOptionChange("login")}>登录</Button>
                    <Button onClick={() => handleOptionChange("register")}>注册</Button>
                </ButtonGroup>


                <div id="user-input-modal">
                    <AnimatePresence mode="wait">
                        {selectedOption === "login" && (
                            <motion.div
                                key="login" // 关键字用于区分不同组件
                                initial={animations.initial}
                                animate={animations.animate}
                                exit={animations.exit}
                                transition={animations.transition}
                            >
                                <LoginUI onClose={onClose} />
                            </motion.div>
                        )}

                        {selectedOption === "register" && (
                            <motion.div
                                key="register"
                                initial={animations.initial}
                                animate={animations.animate}
                                exit={animations.exit}
                                transition={animations.transition}
                            >
                                <Register />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>



                <Button variant="contained" onClick={onClose} id="login-close-button" color="success" >
                    <CloseIcon ></CloseIcon>
                </Button>

            </motion.div>

        </div>
    );
}

export default LoginModal;
