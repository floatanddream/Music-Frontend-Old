import { useEffect, useState } from "react";
import { Box, Button, List, ListItem, ListItemAvatar, ListItemText, Avatar, Typography } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import { usePlayer } from "../../WebMisc/PlayerProvider";
import { useAlert } from "../../WebMisc/AlertProvider";
import { Settings } from "../../WebMisc/Setting";
const SearchResultsPage = () => {
    const {showAlert} = useAlert();
    const { insertNext } = usePlayer();
    const location = useLocation();
    const navigate = useNavigate();
    const [searchContent, setSearchContent] = useState("");
    const [searchResults, setSearchResults] = useState([]);

    // 从查询参数获取 searchContent
    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const content = params.get("content");
        setSearchContent(content || "");
    }, [location]);

    // 使用 API 获取搜索结果
    useEffect(() => {
        if (searchContent.trim() !== "") {
            fetch(`http://${Settings.Server_Host}:7777/api/search/songs?keyword=${searchContent}&page=1&size=100`)
                .then((response) => response.json())
                .then((data) => {
                    setSearchResults(data.data.items); // 设置搜索结果
                })
                .catch((error) => {
                    console.error("API 请求失败:", error);
                });
        } else {
            setSearchResults([]); // 清空结果
        }
    }, [searchContent]);

    return (
        <Box
            sx={{
                padding: 2,
                display: "flex",
                flexDirection: "column",
                gap: 2,
                backgroundColor: "rgba(255, 255, 255, 0.1)",
                borderRadius: 3,
                maxWidth: 600,
                margin: "auto",
            }}
        >
            <Typography
                variant="h5"
                sx={{ color: "#fff", textAlign: "center", fontWeight: "bold" }}
            >
                搜索结果
            </Typography>

            {/* 搜索结果列表 */}
            {searchResults.length > 0 ? (
                <List>
                    {searchResults.map((result) => (
                        <ListItem
                            key={result.songId}
                            sx={{
                                background: "rgba(255, 255, 255, 0.1)",
                                borderRadius: 3,
                                marginBottom: 1,
                            }}
                        >
                            <ListItemAvatar>
                                <Avatar src={`http://${Settings.Server_Host}:9000/songpicture/Songs-Pic-x1024/${result.picFilename}`} alt={result.title} />
                            </ListItemAvatar>
                            <ListItemText
                                primary={
                                    <Typography sx={{ color: "#fff", fontWeight: "bold" }}>
                                        {result.title}
                                    </Typography>
                                }
                                secondary={
                                    <Typography sx={{ color: "#ccc" }}>
                                        {result.artist} - {result.album} ({result.duration}秒)
                                    </Typography>
                                }
                            />
                            <Button
                                variant="outlined"
                                color="secondary"
                                onClick={() => {insertNext(result.songId);}}
                            >
                                加入到列表
                            </Button>
                        </ListItem>
                    ))}
                </List>
            ) : (
                <Typography sx={{ color: "#ccc", textAlign: "center", marginTop: 2 }}>
                    暂无与“{searchContent}”匹配的结果。
                </Typography>
            )}
        </Box>
    );
};

export default SearchResultsPage;
