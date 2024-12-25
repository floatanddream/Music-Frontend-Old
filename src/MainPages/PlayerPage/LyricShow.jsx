import React, { useState, useEffect, useRef } from "react";
import { Box, Typography } from "@mui/material";

import { usePlayerPage } from "../../WebMisc/PlayerPageProvider";
import { usePlayer } from "../../WebMisc/PlayerProvider";

const LyricShow = () => {
  const { lyrics } = usePlayerPage();
  const {
    state: { progress, currentTime },
    setTime,
  } = usePlayer();
  const [lyricIndex, setLyricIndex] = useState(0); // 当前歌词索引
  const [isUserScrolling, setIsUserScrolling] = useState(false); // 用户滚动状态
  const containerRef = useRef(null); // 歌词容器引用
  const contentRef = useRef(null); // 内容容器引用
  const scrollTimeout = useRef(null); // 滚动定时器
  const translateYRef = useRef(0); // 保存当前 `translateY`

  // 查找当前歌词索引
  const findIndex = (lrcData) => {
    for (let i = 0; i < lrcData.length; i++) {
      if (currentTime + 0.5 < lrcData[i].time) {
        return i - 1;
      }
    }
    return lrcData.length - 1; // 播放到最后一句
  };

  // 滚动到指定歌词位置
  const scrollToCurrentLyric = () => {
    if (!lyrics || !containerRef.current || !contentRef.current || lyrics.length === 0)
      return;

    const containerHeight = containerRef.current.clientHeight; // 容器高度
    const lis = Array.from(contentRef.current.children); // 获取所有歌词行

    // 动态计算每句歌词的高度
    const heights = lis.map((li) => li.offsetHeight);

    // 累积高度计算偏移量
    const offset =
      heights.slice(0, lyricIndex).reduce((sum, height) => sum + height, 0) +
      heights[lyricIndex] / 2 -
      containerHeight / 8; // 滚动到容器的 1/8 位置

    const maxOffset = Math.max(
      0,
      contentRef.current.scrollHeight - containerRef.current.clientHeight
    ); // 最大偏移量
    const clampedOffset = Math.max(0, Math.min(offset, maxOffset));

    // 更新 transform 样式
    translateYRef.current = clampedOffset;
    contentRef.current.style.transform = `translateY(-${clampedOffset}px)`;
  };

  // 监听播放器的时间变化，更新当前歌词索引
  useEffect(() => {
    if (!lyrics || lyrics.length === 0) return;
    const index = findIndex(lyrics);
    setLyricIndex(index);
  }, [currentTime, lyrics]);

  // 当歌词索引变化时，滚动到对应位置（如果用户未手动滚动）
  useEffect(() => {
    if (!isUserScrolling) scrollToCurrentLyric();
  }, [lyricIndex, isUserScrolling]);

  // 监听用户滚动行为
  useEffect(() => {
    const container = containerRef.current;
    if (!container || !contentRef.current) return;

    // 滚轮事件处理
    const handleWheel = (e) => {
      e.preventDefault(); // 阻止默认滚动行为
      setIsUserScrolling(true);

      // 清除停止滚动的定时器
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);

      // 计算新的偏移量
      const delta = e.deltaY;
      const maxOffset =
        contentRef.current.scrollHeight - container.clientHeight; // 最大偏移量
      const newOffset = Math.max(
        0,
        Math.min(translateYRef.current + delta, maxOffset)
      );

      // 更新 translateY
      translateYRef.current = newOffset;
      contentRef.current.style.transform = `translateY(-${newOffset}px)`;

      // 设置滚动停止后恢复自动对齐的定时器
      scrollTimeout.current = setTimeout(() => {
        setIsUserScrolling(false);
        scrollToCurrentLyric(); // 恢复到当前歌词位置
      }, 2000); // 停止滚动 2 秒后恢复自动滚动
    };

    // 触摸事件处理
    let startY = 0; // 记录触摸起点
    let isTouching = false; // 标记是否正在触摸

    const handleTouchStart = (e) => {
      e.preventDefault(); // 阻止默认滚动行为
      if (e.touches.length === 1) {
        isTouching = true;
        startY = e.touches[0].clientY; // 记录触摸起点
        setIsUserScrolling(true); // 用户滚动状态
      }
    };

    const handleTouchMove = (e) => {
      e.preventDefault();
      if (!isTouching || e.touches.length !== 1) return;

      const currentY = e.touches[0].clientY; // 当前触摸点
      const delta = startY - currentY; // 计算移动距离
      startY = currentY; // 更新起点为当前点

      const maxOffset =
        contentRef.current.scrollHeight - container.clientHeight; // 最大偏移量
      const newOffset = Math.max(
        0,
        Math.min(translateYRef.current + delta, maxOffset)
      );

      // 更新 translateY
      translateYRef.current = newOffset;
      contentRef.current.style.transform = `translateY(-${newOffset}px)`;
    };

    const handleTouchEnd = () => {
      isTouching = false;
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);

      // 设置滚动停止后恢复自动对齐的定时器
      scrollTimeout.current = setTimeout(() => {
        setIsUserScrolling(false);
        scrollToCurrentLyric(); // 恢复到当前歌词位置
      }, 2000); // 停止滚动 2 秒后恢复自动滚动
    };

    // 事件绑定
    container.addEventListener("wheel", handleWheel, { passive: false }); // 鼠标滚轮
    container.addEventListener("touchstart", handleTouchStart, { passive: true }); // 触摸开始
    container.addEventListener("touchmove", handleTouchMove, { passive: false }); // 触摸移动
    container.addEventListener("touchend", handleTouchEnd, { passive: true }); // 触摸结束

    // 清理事件监听
    return () => {
      container.removeEventListener("wheel", handleWheel);
      container.removeEventListener("touchstart", handleTouchStart);
      container.removeEventListener("touchmove", handleTouchMove);
      container.removeEventListener("touchend", handleTouchEnd);
    };
  }, []);


  return (
    <Box
      ref={containerRef}
      sx={{
        marginLeft: "50px",
        flex: 4,
        overflow: "hidden", // 隐藏滚动条，改为自定义滚动
        height: "100%",
        position: "relative",
        paddingTop: "10%",
        boxSizing: "border-box",
      }}
    >
      {/* 内容容器 */}
      <Box
        ref={contentRef}
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "flex-start",
          transition: isUserScrolling ? "none" : "all 1s cubic-bezier(0.27, 0.57, 0, 0.9)",
        }}
      >
        {lyrics ? (
          lyrics.map((item, index) => (
            <Typography
              onClick={() => {
                setTime(item.time);
              }}
              key={item.time || index}
              sx={{
                borderRadius:"10px",
                width:"90%",
                cursor: "pointer",
                marginLeft: "5vh",
                overflow: "visible",
                fontSize: "2.5rem",
                fontFamily: "苹方",
                fontWeight: "bold",
                color: "#fff", // 基础字体颜色
                opacity: index === lyricIndex ? 0.85 : 0.15,
                mixBlendMode: "overlay", // 与背景动态融合，增强对比度
                transition: "all 0.8s ease", // 平滑动画
                padding: index === lyricIndex ? "5vh 0 5vh 3vh" : "2.5vh 0 2.5vh 3vh", // 左边添加 3vh 的内边距
                textShadow: index === lyricIndex
                  ? "0 0 15px rgba(255, 255, 255, 0.3)" // 柔和炫光
                  : "none",
                "&:hover": {
                  // border: "1px solid",
                  opacity: 0.85,
                  mixBlendMode: "normal",
                  textShadow: "0 0 15px rgba(255, 255, 255, 0.3)",
                  background:"linear-gradient(90deg, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0.1) 100%)"
                }
              }}
            >
              {item.words}
              <Typography
                sx={{
                  fontFamily: "苹方",
                  fontWeight: "bold",
                  color: "#fff",
                  fontSize: "1.5rem",
                }}
              >
                {item.translate}
              </Typography>
            </Typography>
          ))
        ) : (
          <Typography sx={{ fontSize: "1.5rem" }}>暂无歌词</Typography>
        )}
      </Box>
    </Box>
  );
};
export default LyricShow;