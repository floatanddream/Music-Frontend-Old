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

export default function renderArtists(artists, maxTotalLength = 30,navigate) {
    if (!artists || artists.length === 0) {
        return ;
    }
    let totalLength = 0; // 当前累计长度
    let displayedArtists = []; // 显示的歌手数组
    let isTruncated = false; // 是否已被截断

    for (let i = 0; i < artists.length; i++) {
        const artist = artists[i];
        const artistName = artist.artistName;


        // 如果加上当前歌手的名字长度会超过限制
        if (totalLength + artistName.length > maxTotalLength) {
            const remainingLength = maxTotalLength - totalLength;

            // 如果还有剩余长度，用 `truncateText` 截断当前歌手名
            if (remainingLength > 0) {
                displayedArtists.push(
                    <span
                        key={artist.artistId}
                        onClick={() => navigate(`/artist?id=${artist.artistId}`)}
                        style={{
                            color: "#ccc",
                            textDecoration: "none",
                            cursor: "pointer",
                        }}
                    >
                        {truncateText(artistName, remainingLength)}
                    </span>
                );
            }

            isTruncated = true; // 标记为截断
            break; // 退出循环
        } else {
            // 如果名字长度在限制范围内
            totalLength += artistName.length + 2; // 加上名字长度和分隔符的长度
            displayedArtists.push(
                <span
                    key={artist.artistId}
                    onClick={() => navigate(`/artist?id=${artist.artistId}`)}
                    style={{
                        color: "#ccc",
                        textDecoration: "none",
                        cursor: "pointer",
                    }}
                >
                    {artistName}
                </span>
            );

            // 如果不是最后一个歌手，添加分隔符 ", "
            if (i < artists.length - 1) {
                displayedArtists.push(" / ");
            }
        }
    }

    // 如果已截断，最后追加 "..."
    if (isTruncated) {
        displayedArtists.push("...");
    }

    // 返回带 Tooltip 的渲染结果
    return (
        <Tooltip title={artists.map((artist) => artist.artistName).join(" / ")} arrow>
            <span style={{ cursor: "default" }}>{displayedArtists}</span>
        </Tooltip>
    );
};