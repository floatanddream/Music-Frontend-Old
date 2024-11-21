import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import LoginModal from "./LoginModal";
import "./UserControl.css";

function UserControl() {
  const [isLoginVisible, setLoginVisible] = useState(false);

  const handleUserControlClick = () => {
    setLoginVisible(true);
    document.body.style.overflow = "hidden"; // 禁止背景滚动
  };

  const handleCloseLogin = () => {
    setLoginVisible(false);
    document.body.style.overflow = "auto"; // 恢复背景滚动
  };

  return (
    <>
      {/* 用户控制区域 */}
      <div id="user-control" onClick={handleUserControlClick}>
        <div id="user-avatar-container">
          <img
            src="http://127.0.0.1:9000/userpicture/User-Pic-x1024/bec94ac742ea12f2-200.jpg"
            alt="User Avatar"
          />
        </div>
        <div id="user-name">
          <span>未登录</span>
        </div>
      </div>

      {/* 登录弹窗 */}
      <AnimatePresence>
        {isLoginVisible && (
          <motion.div
            initial={{ backdropFilter: "blur(0px)" }}
            animate={{ backdropFilter: "blur(5px)" }}
            exit={{ backdropFilter: "blur(0px)" }}
            transition={{ duration: 0.5 }}
            className="modal-overlay"
          >
            <LoginModal isVisible={isLoginVisible} onClose={handleCloseLogin} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default UserControl;
