import React, { createContext, useContext, useState } from 'react';
import Alert from '@mui/material/Alert';
import { motion, AnimatePresence } from 'framer-motion';

// 创建上下文
const AlertContext = createContext();

// 提供者组件
export const AlertProvider = ({ children }) => {
  const [alerts, setAlerts] = useState([]);

  // 显示新警告
  const showAlert = (severity, msg) => {
    const id = new Date().getTime(); // 唯一ID
    setAlerts((prev) => [...prev, { id, severity, msg }]);

    // 自动清理警告
    setTimeout(() => {
      setAlerts((prev) => prev.filter((alert) => alert.id !== id));
    }, 5000);
  };

  return (
    <AlertContext.Provider value={{ showAlert }}>
      {children}
      <div
        style={{
          position: 'fixed',
          top: 16,
          right: 16,
          zIndex: 9999, // 设置为一个较高的值，确保在模态框上面
        }}
      >
        <AnimatePresence>
          {alerts.map((alert) => (
            <motion.div
              key={alert.id}
              initial={{ x: '100%', opacity: 0 }} // 初始状态（从右侧外部）
              animate={{ x: -50, opacity: 1 }} // 滑入到右侧，保留 20px 间距
              exit={{ x: '100%', opacity: 0 }} // 出场动画
              transition={{ type: "spring", stiffness: 600, damping: 30 }} // 动画时长
              style={{ marginBottom: '8px' }} // 通知间距
            >
              <Alert severity={alert.severity} sx={{ width: '100%' }}>
                {alert.msg}
              </Alert>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </AlertContext.Provider>
  );
};

// 自定义 Hook 简化调用
export const useAlert = () => useContext(AlertContext);
