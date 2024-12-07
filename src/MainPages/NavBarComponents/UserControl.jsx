import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import LoginModal from "./LoginModal"; // 登录弹窗组件
import UserCenter from "../UserCenter/UserCenter"; // 用户中心组件
import "./UserControl.css";
import { Settings } from "../../WebMisc/Setting";
import { useUser } from "../../WebMisc/UserProvider";

function UserControl() {
  const { user, isLoggedIn } = useUser(); // 获取用户信息和登录状态
  const [isLoginVisible, setLoginVisible] = useState(false); // 登录窗口可见性
  const [isUserCenterOpen, setIsUserCenterOpen] = useState(false); // 用户中心可见性

  // 打开登录窗口
  const handleOpenLogin = () => {
    setLoginVisible(true);
    document.body.style.overflow = "hidden"; // 禁止背景滚动
  };

  // 关闭登录窗口
  const handleCloseLogin = () => {
    setLoginVisible(false);
    document.body.style.overflow = "auto"; // 恢复背景滚动
  };

  // 打开用户中心
  const handleOpenUserCenter = () => {
    setIsUserCenterOpen(true);
    document.body.style.overflow = "hidden"; // 禁止背景滚动
  };

  // 关闭用户中心
  const handleCloseUserCenter = () => {
    setIsUserCenterOpen(false);
    document.body.style.overflow = "auto"; // 恢复背景滚动
  };

  // 点击用户控制组件逻辑
  const handleUserControlClick = () => {
    // console.log(isLoggedIn);
    if (isLoggedIn()) {
      // 如果已登录，打开用户中心
      handleOpenUserCenter();
    } else {
      // 如果未登录，打开登录窗口
      handleOpenLogin();
    }
  };

  return (
    <>
      {/* 用户控制区域 */}
      <div id="user-control" onClick={handleUserControlClick}>
        <div id="user-avatar-container">
          <img
            src={
              user && user.userInfo.profilePicUrl
                ? `http://${Settings.Server_Host}:9000/userpicture/User-Pic-x1024/${user.userInfo.profilePicUrl}` // 登录后显示头像
                : "path_to_default_image.jpg" // 未登录显示默认头像
            }
            alt="User Avatar"
          />
        </div>
        <div id="user-name">
          <span>{user ? user.userInfo.username : "未登录"}</span> {/* 显示用户名或未登录 */}
        </div>
      </div>

      {/* 登录窗口 */}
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

      {/* 用户中心窗口 */}
      <AnimatePresence>
        {isUserCenterOpen && (
          <motion.div
            initial={{ backdropFilter: "blur(0px)" }}
            animate={{ backdropFilter: "blur(5px)" }}
            exit={{ backdropFilter: "blur(0px)" }}
            transition={{ duration: 0.5 }}
            className="modal-overlay"
          >
            <UserCenter
              user={user} // 可选
              isOpen={isUserCenterOpen}
              onClose={handleCloseUserCenter} // 关闭用户中心
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default UserControl;
