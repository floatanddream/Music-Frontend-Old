import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./LoginModal.css";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import { Button } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ButtonGroup from "@mui/material/ButtonGroup";
import LoginUI from "./LoginUI";

import RegisterUI from "./RegisterUI";
import zIndex from "@mui/material/styles/zIndex";

const animations = {
  initial: { opacity: 0, scale: 0.9 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.9 },
  transition: { duration: 0.3 },
};

function LoginModal({ isVisible, onClose }) {
  if (!isVisible) return null;

  const [selectedOption, setSelectedOption] = useState("login");

  const handleOptionChange = (value) => {
    setSelectedOption(value);
  };

  return (
    <div className="modal-overlay">
      <motion.div
        className="modal-content"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.4 }}
        style={{zIndex:10086}}
      >
        <div className="header-section">
          <ButtonGroup
            variant="contained"
            aria-label="login-register-buttons"
            color="success"
            className="button-group"
          >
            <Button
              className={`tab-button ${selectedOption === "login" ? "active" : ""}`}
              onClick={() => handleOptionChange("login")}
            >
              登录
            </Button>
            <Button
              className={`tab-button ${selectedOption === "register" ? "active" : ""}`}
              onClick={() => handleOptionChange("register")}
            >
              注册
            </Button>
          </ButtonGroup>

          <Button onClick={onClose} className="close-button">
            <CloseIcon />
          </Button>
        </div>

        <div id="user-input-modal">
          <AnimatePresence mode="wait">
            {selectedOption === "login" && (
              <motion.div
                key="login"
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
                <RegisterUI />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}

export default LoginModal;
