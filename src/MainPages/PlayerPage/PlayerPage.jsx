import React from "react";
import { Box } from "@mui/material";

import SongControl from "./SongControl";
// 左侧面板

import LyricShow from "./LyricShow";











const PlayerPage = () => {

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        flexDirection: "row",
        color: "#fff",
        padding: 3,
        boxSizing: "border-box",
        width: "100%",
      }}
    >
      {/* 左侧面板 */}
      <SongControl />

      {/* 右侧面板 */}
      <LyricShow />
    </Box>
  );
};

export default PlayerPage;
