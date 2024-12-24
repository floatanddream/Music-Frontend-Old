import React, { useState, useEffect, useMemo } from "react";
import { BackgroundRender, PixiRenderer } from "@applemusic-like-lyrics/react";
import { useUser } from "../WebMisc/UserProvider";
import { Settings } from "../WebMisc/Setting";
import { usePlayer } from "../WebMisc/PlayerProvider";

const Background = React.memo(() => {
  const {
    state: { coverUrl, isPlaying },
  } = usePlayer();
  const { user } = useUser();
  const [albumUrl, setAlbumUrl] = useState("");

  // 使用 useMemo 保证依赖项稳定
  const stableUser = useMemo(() => user, [user]);
  const stableCoverUrl = useMemo(() => coverUrl, [coverUrl]);
  const stableIsPlaying = useMemo(() => isPlaying, [isPlaying]);

  useEffect(() => {
    
    const newAlbumUrl =
      stableUser && !stableIsPlaying
        ? `http://${Settings.Server_Host}:9000/userpicture/User-Pic-x1024/${stableUser.userInfo.profilePicUrl}`
        : stableCoverUrl;

    // 避免不必要的状态更新
    if (albumUrl !== newAlbumUrl) {
      setAlbumUrl(newAlbumUrl);
    }
    
  }, [stableUser, stableIsPlaying, stableCoverUrl, albumUrl]);

//   console.log("Dependencies changed:", {
//     user: stableUser,
//     isPlaying: stableIsPlaying,
//     coverUrl: stableCoverUrl,
//   });
  

  return (
    <>
      <BackgroundRender
        style={{
          position: "fixed",
          top: "0",
          left: "0",
          width: "100%",
          height: "100%",
          zIndex: "-1000",
        }}
        album={
          albumUrl
            ? albumUrl
            : "https://p1.music.126.net/lE3-1vHK8_nSjimh9WEQKw==/109951168848074408.jpg"
        }
        renderer={PixiRenderer}
        fps={60}
        renderScale={0.5}
        flowSpeed={1}
      />
    </>
  );
});

export default Background;
