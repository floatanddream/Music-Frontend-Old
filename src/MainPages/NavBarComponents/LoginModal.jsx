import React from "react";
import { motion } from "framer-motion";
import "./LoginModal.css";

function LoginModal({ isVisible, onClose }) {
  if (!isVisible) return null;

  return (
    <div className="modal-overlay">
      <motion.div
        className="modal-content"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.5 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
      >
        <h2>登录</h2>
        <form>
          <label>
            账号：
            <input type="text" name="username" placeholder="请输入账号" />
          </label>
          <label>
            密码：
            <input type="password" name="password" placeholder="请输入密码" />
          </label>
          <button type="submit">登录</button>
        </form>
        <button className="close-button" onClick={onClose}>
          关闭
        </button>
      </motion.div>
    </div>
  );
}

export default LoginModal;
