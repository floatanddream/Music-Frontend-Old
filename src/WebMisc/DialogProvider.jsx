import React, { createContext, useState, useContext } from "react";
import ReactDOM from "react-dom";
import { Dialog, DialogTitle, DialogActions, Button } from "@mui/material";

// 创建 Context
const DialogContext = createContext();

// 提供全局对话框的状态和操作方法
export const DialogProvider = ({ children }) => {
  const [dialog, setDialog] = useState(null); // 当前显示的对话框内容

  // 打开对话框，传入要显示的对话框组件
  const openDialog = (component) => setDialog(component);

  // 关闭对话框
  const closeDialog = () => setDialog(null);

  return (
    <DialogContext.Provider value={{ openDialog, closeDialog }}>
      {children}
      {/* 渲染对话框内容到 Portal */}
      {dialog &&
        ReactDOM.createPortal(
          <div>{dialog}</div>, // 包装一层用于 Portal 管理
          document.body // 渲染到 body 元素下
        )}
    </DialogContext.Provider>
  );
};

// 创建 Hook 用于使用 DialogContext
export const useDialog = () => useContext(DialogContext);

