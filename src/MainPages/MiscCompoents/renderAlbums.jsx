import {
    Tooltip,
} from "@mui/material";


// truncateText 函数：限制单个歌手名称字符数
const truncateText = (text, maxLength) => {
    if (text.length > maxLength) {
        return text.substring(0, maxLength) + "...";
    }
    return text;
};

export default function renderAlbums (albums,navigate)  {
 
    if(!albums) return;
        return albums.map((album) => (
            <Tooltip key={album.albumId} title={album.albumName} arrow>

                <span
                        onClick={()=>navigate(`/album?id=${album.albumId}`)}
                    style={{
                        color: "#ccc",
                        textDecoration: "none",
                        cursor:"pointer"
                    }}
                    >
                        {truncateText(album.albumName, 15)}
                    </span>
            </Tooltip>
        ));
    };