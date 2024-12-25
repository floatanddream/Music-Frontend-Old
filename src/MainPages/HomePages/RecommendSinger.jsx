import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import axios from "axios";
import { Settings } from "../../WebMisc/Setting";
import { useNavigate } from "react-router-dom";
const RecommendSinger = React.memo(() => {
    const navigate = useNavigate();
  const [artists, setArtists] = useState([]);
  const [loading, setLoading] = useState(true);

  // 获取推荐歌手数据
  useEffect(() => {
    const fetchArtists = async () => {
      try {
        const response = await axios.get(
          `http://${Settings.Server_Host}:7777/api/artists/recommend/18`
        );
        if (response.data.success) {
          setArtists(response.data.data);
        } else {
          console.error(response.data.errorMsg || "无法获取推荐歌手数据");
        }
      } catch (error) {
        console.error("请求失败:", error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchArtists();
  }, []);

  const getRandomHeightRatio = () => Math.random() * 0.5 + 1; // 高度比例在 1~1.5 倍范围内

  // 随机判断是否显示文字
  const shouldShowText = () => Math.random() < 0.8;


  if (loading) {
    return <div>加载中...</div>;
  }

  return (
    <>
      <Box
        sx={{
          width: "90%",
          margin: "2em auto",
          display: "flex",
          justifyContent: "space-between",
          gap: "20px",
          transition:"0.5s",
        }}
      >
      
        {/* 根据推荐歌手数据生成图片和名字 */}
        {Array.from({ length: 9 }, (_, colIndex) => (
        <Box
          key={colIndex}
          className="column"
          sx={{
            flex: "1 1 0",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            transition:"0.5s",
          }}
        >
          {artists
            .slice(colIndex * 2, colIndex * 2 + 2) // 每列展示 2 个歌手
            .map((artist) => {
                {/* console.log(artist) */}
              const heightRatio = getRandomHeightRatio(); // 每张图片生成不同高度比例
              return (
                <Box
                  key={artist.artistId}
                  onClick={() => {
                    navigate(`/artist?id=${artist.artistId}`);
                  }}
                  sx={{
                    cursor:"pointer",
                    position: "relative",
                    width: "100%", // 图片宽度适配列
                    paddingTop: `${heightRatio * 100}%`, // 使用 paddingTop 模拟高度
                    borderRadius: "8px",
                    overflow: "hidden",
                    boxShadow: "0 0 3px #0008",
                    transition:"0.5s",
                    "&:hover": {
                      transform: "scale(1.05)", // 放大效果
                    },
                  }}
                >
                  <img
                    src={`http://${Settings.Server_Host}:9000/artistpicture/Artist-Pic-x1024/${artist.picFilename}`}
                    alt={artist.artistName}
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "cover", // 图片裁剪
                      objectPosition: "center", // 居中显示
                      
                      
                    }}
                  />
                  {/* 渐变效果 */}
                  <Box
                    sx={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      background: "linear-gradient(to bottom, rgba(0,0,0,0) 50%, rgba(0,0,0,0.8))", // 渐变效果
                      zIndex: 1,
                    }}
                  ></Box>
                  {shouldShowText() && (
                    <Box
                      sx={{
                        position: "absolute",
                        bottom: "5px",
                        // left: "10px",
                        textAlign:"center",
                        color: "#fff", // 文字颜色
                        padding: "5px 10px", // 内边距
                        borderRadius: "4px", // 圆角
                        fontSize: "0.8rem", // 字体大小
                        zIndex: 2, // 保证文字位于最上层
                      }}
                    >
                      {artist.artistName}
                    </Box>
                  )}
                </Box>
              );
            })}
        </Box>
      ))}
      </Box>
    </>
  );
});

export default RecommendSinger;
