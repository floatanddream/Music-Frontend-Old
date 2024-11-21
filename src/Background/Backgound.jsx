import { BackgroundRender, PixiRenderer } from "@applemusic-like-lyrics/react";
import { useState } from "react";
function Background() {
    const [albumUrl, setAlbumUrl] = useState("http://p4.music.126.net/oturu1a367RA5eVTa2JqnQ==/109951167466499210.jpg");
    // const [currentTime, setCurrentTime] = useState(0);
    const Urls=["http://p1.music.126.net/sZ-KVmxSvFiygWyCzxnV8w==/109951169694705559.jpg?param=180y180",
        "http://p1.music.126.net/F39WX4gFXc1BeIEr4QBRIg==/109951168659108142.jpg?param=180y180",
        "http://p1.music.126.net/-1qPFRYeq4i2UU4u24cjTw==/109951168942325756.jpg?param=180y180",
        "http://p1.music.126.net/z0-ZUA9ZACpc03utMtihIw==/109951168952378498.jpg?param=180y180"
    ]
    const [index, setIndex] = useState(0);
    const changeAlbum = () => {
        setIndex(index + 1);
        if (index === Urls.length - 1) {
            setIndex(0);
        }
        setAlbumUrl(Urls[index]);
    }
    setTimeout(changeAlbum, 5000);
   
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
                album={albumUrl}
                renderer={PixiRenderer}
                fps={60}
                renderScale={1}
                playing={false}
            />

        </>
    )
}
export default Background;