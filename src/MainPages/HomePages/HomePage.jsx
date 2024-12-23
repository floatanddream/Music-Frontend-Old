import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Button,
  Card,
  CardMedia,
  CardContent,
  CardActionArea,
  Stack,
  Grid2,
  IconButton
} from "@mui/material";
import { Refresh, RefreshOutlined } from "@mui/icons-material";
import { motion, AnimatePresence } from "framer-motion";

import { usePlayer } from "../../WebMisc/PlayerProvider";
import { useUser } from "../../WebMisc/UserProvider";
import { Settings } from "../../WebMisc/Setting";
import SongDisplay from "./SongDisplay";
import { useAlert } from "../../WebMisc/AlertProvider";
// 获取当前时间的问候语
const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "早上好";
  if (hour < 18) return "下午好";
  return "晚上好";
};

function QuoteDisplay({ quote }) {
  return (
    <AnimatePresence mode="wait"> {/* 确保组件退出后再加载 */}
      <motion.div
        key={quote[0]} // 使用 quote 的内容作为唯一 key
        initial={{ opacity: 0, x: -20 }} // 初始状态：透明 & 向下偏移
        animate={{ opacity: 1, x: 0 }} // 动画完成：完全可见 & 归位
        exit={{ opacity: 0, x: 20 }} // 退出动画：透明 & 向上偏移
        transition={{ duration: 0.5, ease: "easeOut" }} // 动画时长 & 缓动效果
      >
        <Typography variant="h6" sx={{ mb: 2 }}>
          {quote[0]}
          <Typography variant="subtitle1" sx={{ mb: 2 }}>
            《{quote[1]}》
          </Typography>
        </Typography>
      </motion.div>
    </AnimatePresence>
  );
}



function RecommemdSinger()
{
  const getRandomSize = () => {
    // 生成 100-600 范围内的随机整数（100 的倍数）
    const base = 100;
    const min = 4;
    const max = 6; // 6 表示 600 / 100
    return Math.floor(Math.random() * (max - min + 1) + min) * base;
  };
  return(
    <>
      <Box sx={{
        width: "90%",
        margin: "2em auto",
        display: "flex",
        justifyContent: "space-between",
        gap: "20px"
        

      }}>
        {Array.from({ length: 8 }, (_, i) => (
          <Box
            key={i}
            className="column"
            sx={{
                flex:"1 1 0",
                display:"flex",
                alignItems:"center"
            }}
          >
            <Box className="content" sx={{display:"flex",flexDirection:"column",gap:2}}>
            {Array.from({ length: 2 }).map((_, j) => {
            const width = getRandomSize();
            const height = getRandomSize();
            return (
              <img
                key={j}
                src={`https://picsum.photos/${width}/${height}?random=${i * 2 + j}`}
                alt={`image-${i * 2 + j}`}
                style={{
                  width: "100%", // 让图片宽度适配列
                  borderRadius: "8px", // 可选：图片圆角
                  boxShadow:"0 0 3px #0008"
                }}
              />
            );
          })}
            </Box>
          </Box>
        ))}

      </Box>
    </>
  )
}








function HomePage() {
  const { showAlert } = useAlert();
  const { user, userLikes, userRecommend, fetchUserRecommend } = useUser();
  const { addIdsToPlaylist } = usePlayer();
  const [songs, setSongs] = useState([]);
  const [playlists, setPlaylists] = useState([]);
  const [rotate, setRotate] = useState(0); // 控制旋转角度

  


  useEffect(() => {
    // 模拟数据加载

    setPlaylists([
      { id: 1, name: "轻音乐精选", coverUrl: "playlist1.jpg" },
      { id: 2, name: "经典老歌", coverUrl: "playlist2.jpg" },
    ]);

  }, []);

  const [quote, setQuote] = useState(["生活就像海洋，只有意志坚强的人，才能到达彼岸。", "马丁·路德·金"]);
  const [quotes, setQuotes] = useState([]);

  useEffect(() => {
    // 从API获取格言
    fetch(`http://${Settings.Server_Host}:7777/api/quotes/get/10`)
      .then((response) => response.json())
      .then((data) => {
        if (data.success && data.data) {
          setQuotes(data.data.map((quote) => [quote.content, quote.source])); // 提取格言内容
        } else {
          console.error("获取格言失败", data.errorMsg || "未知错误");
        }
      })
      .catch((error) => {
        console.error("获取格言时发生错误:", error);
      });
  }, []);

  useEffect(() => {
    if (quotes.length > 0) {
      const intervalId = setInterval(() => {
        const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
        setQuote(randomQuote); // 更新格言
      }, 10000); // 每10秒切换一次格言

      return () => clearInterval(intervalId); // 清除定时器
    }
  }, [quotes]);


  return (
    <>
      {/* 顶部问候区 */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 4,
        }}
      >
        {/* 问候内容 */}
        <Box sx={{ flex: 1, color: "#fff", maxWidth: "50vh" }}>
          <Typography variant="h4" sx={{ fontWeight: "bold" }} gutterBottom>
            {`${getGreeting()}，${user?.userInfo.username || "游客"}！`}
          </Typography>
          <QuoteDisplay quote={quote} />


        </Box>

        {/* 用户信息展示 */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            ml: 4,
            color: "#fff",
          }}
        >
          {/* 用户头像 */}
          <CardMedia
            component="img"
            image={
              `http://${Settings.Server_Host}:9000/userpicture/User-Pic-x1024/${user?.userInfo.profilePicUrl
              }` ||
              "https://via.placeholder.com/120?text=头像" // 默认头像
            }
            alt="用户头像"
            sx={{
              width: 120,
              height: 120,
              borderRadius: "50%",
              boxShadow: 3,
            }}
          />
          {/* 用户等级 */}
          <Typography
            variant="body1"
            sx={{ mt: 2, fontWeight: "bold", textAlign: "center" }}
          >
            {user?.userInfo.userLevel
              ? `等级: ${user?.userInfo.userLevel}`
              : "未登录"}
          </Typography>
          {/* 随机歌词 */}
          <Typography
            variant="caption"
            sx={{
              mt: 1,
              fontStyle: "italic",
              textAlign: "center",
              color: "#fff",
            }}
          >
            “没有人能随随便便成功”
          </Typography>
        </Box>
      </Box>

      {/* 歌曲推荐 */}

      {/* 推荐歌曲列表 */}
      <Box sx={{ mb: 4, color: "#fff" }}>
        {/* 标题 */}
        <Typography variant="h5" gutterBottom>
          猜你喜欢
        </Typography>


        {/* 刷新按钮 */}
        <motion.div
          animate={{ rotate }} // 绑定旋转角度
          transition={{ duration: 0.5, ease: "easeInOut" }} // 动画持续时间和效果
          style={{ display: "inline-block", marginBottom: "16px" }}
        >
          <IconButton
            onClick={() => {
              fetchUserRecommend(); // 刷新推荐
              setRotate((prev) => prev + 360);
              showAlert("success", "手气不错！");
            }}
            sx={{
              color: "#fff",
              backgroundColor: "rgba(255, 255, 255, 0.2)",
              backdropFilter: "blur(4px)",
              "&:hover": {
                backgroundColor: "rgba(255, 255, 255, 0.3)",
              },
            }}
          >
            <RefreshOutlined />
          </IconButton>

        </motion.div>


        {/* 推荐歌曲列表动画 */}
        <AnimatePresence mode="wait">
          <motion.div
            key={userRecommend?.map((song) => song.songId).join(",")} // 使用推荐列表的唯一标识触发动画
            initial={{ opacity: 0, x: 100 }} // 动画开始：从右侧滑入
            animate={{ opacity: 1, x: 0 }} // 动画完成：回到正常位置
            exit={{ opacity: 0, x: -100 }} // 动画退出：向左滑出
            transition={{ duration: 0.5, ease: "easeOut" }} // 动画时长和缓动效果
          >
            <SongDisplay songs={userRecommend} />
          </motion.div>
        </AnimatePresence>
      </Box>

      {/* //异性布局 */}
      <RecommemdSinger></RecommemdSinger>


      {/* 推荐歌单 */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" gutterBottom>
          推荐歌单
        </Typography>
        <Grid2 container spacing={3}>
          {playlists.map((playlist) => (
            <Grid2 item xs={12} sm={6} md={4} key={playlist.id}>
              <Card>
                <CardActionArea>
                  <CardMedia
                    component="img"
                    height="140"
                    image={playlist.coverUrl}
                    alt={playlist.name}
                  />
                  <CardContent>
                    <Typography variant="h6">{playlist.name}</Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid2>
          ))}
        </Grid2>
      </Box>

      {/* 喜欢的模块 */}
      <Box sx={{
        overflow: "visible"
      }}>
        <Typography variant="h5" gutterBottom sx={{
          color: "#fff"
        }}>
          我喜欢的歌曲

        </Typography>
        <Button
          variant="contained"
          color="warning"
          sx={{
            color: "#fff",
          }}
          onClick={() => addIdsToPlaylist(userLikes)}
        >
          播放全部
        </Button>
        <SongDisplay songs={user?.likedSongs}></SongDisplay>
      </Box>
    </>
  );
}

export default HomePage;
