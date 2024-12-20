import React, { createContext, useContext, useState, useEffect } from "react";
import { usePlayer } from "./PlayerProvider";
import { Settings } from "./Setting";

// 创建 Context
const PlayerPageContext = createContext();



/**
 * 将一个时间字符串解析为数字（秒）
 * @param {String} timeStr 时间字符串
 * @returns
 */
function parseTime(timeStr) {
  var parts = timeStr.split(':');
  return +parts[0] * 60 + +parts[1];
}


/**
 * 解析歌词字符串
 * 得到一个歌词对象的数组
 * 每个歌词对象：
 * {time:开始时间, words: 歌词内容}
 */
function parseLyric(lyric) {
  var lines = lyric.lrc.split('\n');
  var tlines = lyric.tlyric.split('\n');
  var result = []; // 歌词对象数组
  for (var i = 0; i < lines.length; i++) {
    var str = lines[i];
    var parts = str.split(']');
    var timeStr = parts[0].substring(1);
    
    var obj = {
      time: parseTime(timeStr),
      words: parts[1],
    };
    //如果 obj.words为空或者为undefine，则跳过
    if (obj.words === ''||!obj.words) {
      continue;
    }
    result.push(obj);
  }
  

  if (tlines.length > 0) { 
    for (var i = 0; i < tlines.length; i++) {
      var str = tlines[i];
      var parts = str.split(']');  // 提取时间和翻译歌词
      var timeStr = parts[0].substring(1);  // 获取翻译歌词的时间戳

      // 查找对应时间戳的原歌词对象，并填充翻译歌词
      for (var j = 0; j < result.length; j++) {
        if (result[j].time === parseTime(timeStr)) {
          result[j].translate = parts[1].trim();  // 填充翻译歌词
          break;  // 找到对应时间戳的对象后跳出循环
        }
      }
    }
  }
  console.log(result);
  return result;
}





// Provider 组件
export const PlayerPageProvider = ({ children }) => {
  const {
    state: { currentSongId }, // 当前歌曲 ID
  } = usePlayer();
  const [isPlayerPageOpen, setIsPlayerPageOpen] = useState(false);
  const [lyrics, setLyrics] = useState(null); // 保存歌词数据
  const [loading, setLoading] = useState(false); // 加载状态
  const [error, setError] = useState(null); // 错误状态

  // 当 currentSongId 改变时获取歌词
  useEffect(() => {
    if (!currentSongId) return; // 如果没有歌曲 ID，直接返回
    const fetchLyrics = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(
          `http://${Settings.Server_Host}:7777/api/songs/lyric/${currentSongId}`
        );
        const result = await response.json();
        if (result.success) {
          setLyrics(parseLyric(result.data)); // 保存歌词
        } else {
          throw new Error(result.errorMsg || "Failed to fetch lyrics");
        }
      } catch (err) {
        setError(err.message); // 保存错误信息
      } finally {
        setLoading(false); // 加载完成
      }
    };

    fetchLyrics();
  }, [currentSongId]);
  return (
    <PlayerPageContext.Provider
      value={{
        isPlayerPageOpen,
        setIsPlayerPageOpen,
        lyrics,
        loading,
        error,
      }}
    >
      {children}
    </PlayerPageContext.Provider>
  );
};

// 自定义 Hook，方便使用 Context
export const usePlayerPage = () => {
  const context = useContext(PlayerPageContext);
  if (!context) {
    throw new Error("usePlayerPage must be used within a PlayerPageProvider");
  }
  return context;
};
