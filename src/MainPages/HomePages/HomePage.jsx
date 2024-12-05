import React, { useState, useEffect } from 'react';
import "./HomePage.css"
import { usePlayer } from '../../WebMisc/PlayerProvider';
import { Button } from '@mui/material';
// 格言列表
const quotes = [
  "生活不是等待暴风雨过去，而是要学会在雨中跳舞。",
  "成功并非是做了很多事情，而是做了对的事情。",
  "人生就像音乐，最美的部分往往是最不经意的。",
  "不要等到明天，做今天能做的事。",
  "追求卓越，成功就会在不经意间追上你。"
];

// 模拟获取歌曲推荐和歌单推荐的函数
const fetchRecommendedSongs = () => {
  return [
    { title: "Song 1", artist: "Artist A", coverUrl: "https://via.placeholder.com/100" },
    { title: "Song 2", artist: "Artist B", coverUrl: "https://via.placeholder.com/100" },
    { title: "Song 3", artist: "Artist C", coverUrl: "https://via.placeholder.com/100" }
  ];
};

const fetchRecommendedPlaylists = () => {
  return [
    { name: "热门歌单 1", coverUrl: "https://via.placeholder.com/100" },
    { name: "热门歌单 2", coverUrl: "https://via.placeholder.com/100" },
    { name: "我的收藏歌单", coverUrl: "https://via.placeholder.com/100" }
  ];
};

const fetchUserLikedSongs = () => {
  return [
    { title: "User Song 1", artist: "User Artist", coverUrl: "https://via.placeholder.com/100" },
    { title: "User Song 2", artist: "User Artist", coverUrl: "https://via.placeholder.com/100" }
  ];
};

const fetchUserLikedPlaylists = () => {
  return [
    { name: "User Playlist 1", coverUrl: "https://via.placeholder.com/100" },
    { name: "User Playlist 2", coverUrl: "https://via.placeholder.com/100" }
  ];
};

// 获取当前时间并生成问候语
const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "早上好";
  if (hour < 18) return "下午好";
  return "晚上好";
};


const AddToPlaylistButton = ({ songId }) => {
  const { addToPlaylist } = usePlayer();

  const handleAddToPlaylist = () => {
      addToPlaylist(songId);
      alert(`已将歌曲 ${songId} 添加到播放列表`);
  };

  return (
      <Button
          variant="contained"
          color="primary"
          onClick={handleAddToPlaylist}
      >
          添加到播放列表
      </Button>
  );
};



function HomePage() {
  const {addToPlaylist} = usePlayer();
  const [songs, setSongs] = useState([]);
  const [playlists, setPlaylists] = useState([]);
  const [likedSongs, setLikedSongs] = useState([]);
  const [likedPlaylists, setLikedPlaylists] = useState([]);
  const [quote, setQuote] = useState("");
  // addToPlaylist(55);
  useEffect(() => {
    // 模拟获取数据
    setSongs(fetchRecommendedSongs());
    setPlaylists(fetchRecommendedPlaylists());
    setLikedSongs(fetchUserLikedSongs());
    setLikedPlaylists(fetchUserLikedPlaylists());
    setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
  }, []);

  return (
    <>
      {/* 打招呼模块 */}
      <section className="greeting">
      <AddToPlaylistButton songId={185352} />
        <h1>{`${getGreeting()}！用户名`}</h1>
      </section>

      {/* 格言模块 */}
      <section className="quote">
        <blockquote>{quote}</blockquote>
      </section>

      {/* 歌曲推荐 */}
      <section className="song-recommendation">
        <h2>歌曲推荐</h2>
        <div className="recommendation-list">
          {songs.map((song, index) => (
            <div key={index} className="recommendation-item">
              <img src={song.coverUrl} alt={song.title} />
              <div>{song.title}</div>
              <div>{song.artist}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 歌单推荐 */}
      <section className="playlist-recommendation">
        <h2>歌单推荐</h2>
        <div className="recommendation-list">
          {playlists.map((playlist, index) => (
            <div key={index} className="recommendation-item">
              <img src={playlist.coverUrl} alt={playlist.name} />
              <div>{playlist.name}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 用户喜欢的歌曲 */}
      <section className="liked-songs">
        <h2>我喜欢的歌曲</h2>
        <div className="recommendation-list">
          {likedSongs.map((song, index) => (
            <div key={index} className="recommendation-item">
              <img src={song.coverUrl} alt={song.title} />
              <div>{song.title}</div>
              <div>{song.artist}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 用户喜欢的歌单 */}
      <section className="liked-playlists">
        <h2>我喜欢的歌单</h2>
        <div className="recommendation-list">
          {likedPlaylists.map((playlist, index) => (
            <div key={index} className="recommendation-item">
              <img src={playlist.coverUrl} alt={playlist.name} />
              <div>{playlist.name}</div>
            </div>
          ))}
        </div>

      </section>
    </>
  );
}

export default HomePage;
