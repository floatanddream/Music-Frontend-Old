import { BackgroundRender, PixiRenderer } from "@applemusic-like-lyrics/react";
import { useState,useEffect } from "react";
import { useUser } from "../WebMisc/UserProvider";
import { Settings } from "../WebMisc/Setting";
import { usePlayer } from "../WebMisc/PlayerProvider";

function Background() {
    const {state:{
        coverUrl,
        isPlaying
    }} =usePlayer();
    const [albumUrl, setAlbumUrl] = useState("");
    const {user}=useUser();
    useEffect(() => {
        if(user && !isPlaying){
            setAlbumUrl(`http://${Settings.Server_Host}:9000/userpicture/User-Pic-x1024/${user.userInfo.profilePicUrl}`);
        }
        else{
            setAlbumUrl(coverUrl);
        }
    },[user,isPlaying,coverUrl])
   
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
                album={albumUrl ? albumUrl : "https://p1.music.126.net/lE3-1vHK8_nSjimh9WEQKw==/109951168848074408.jpg"}
                renderer={PixiRenderer}
                fps={60}
                renderScale={0.5}
                flowSpeed={1}
                // playing={true}
            />

        </>
    )
}
export default Background;