import { useEffect, useState } from "react";
import {
    Box,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Typography,
    Button,
    Avatar,
    CircularProgress,
    IconButton,
} from "@mui/material";
import { useLocation } from "react-router-dom";
import { usePlayer } from "../../WebMisc/PlayerProvider";
import { useAlert } from "../../WebMisc/AlertProvider";
import { Settings } from "../../WebMisc/Setting";
import formatDuration from "../../Utils/formatDuration";
import { useUser } from "../../WebMisc/UserProvider";
import { Favorite, FavoriteBorder, PlaylistAdd } from "@mui/icons-material";
import SongListShow from "../MiscCompoents/SongListShow";


const SearchResultsPage = () => {
    const { showAlert } = useAlert();
    const { insertNext } = usePlayer();
    const location = useLocation();
    const [searchContent, setSearchContent] = useState("");
    const [searchResults, setSearchResults] = useState([]);
    const [loading, setLoading] = useState(false); // 加载状态
    const { likeSong,//喜欢歌曲传入id
        unlikeSong,//取消喜欢歌曲传入id
        userLikes } = useUser(); //userLikes为id数组 

    // 从查询参数获取 searchContent
    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const content = params.get("content");
        setSearchContent(content || "");
    }, [location]);

    // 使用 API 获取搜索结果
    useEffect(() => {
        if (searchContent.trim() !== "") {
            setLoading(true); // 开始加载
            fetch(`http://${Settings.Server_Host}:7777/api/search/songs?keyword=${searchContent}&page=1&size=100`)
                .then((response) => response.json())
                .then((data) => {
                    setSearchResults(data.data.items); // 设置搜索结果
                })
                .catch((error) => {
                    console.error("API 请求失败:", error);
                    showAlert("加载失败，请重试", "error");
                })
                .finally(() => {
                    setLoading(false); // 加载完成
                });
        } else {
            setSearchResults([]); // 清空结果
        }
    }, [searchContent]);

    return (
        <Box
            sx={{
                padding: 4,
                backgroundColor: "rgba(0, 0, 0, 0.5)",
                borderRadius: 3,
                maxWidth: "100%",
                // margin: "auto",
                marginTop: 4,
            }}
        >
            <Typography
                variant="h3"
                sx={{ color: "#fff", textAlign: "center", fontWeight: "bold", marginBottom: 5 }}
            >
                {searchContent}
                <Typography
                    variant="caption"
                    sx={{ color: "rgba(255,255,255,0.6)", textAlign: "center", fontWeight: "bold", marginBottom: 5 }}
                >
                    的搜索结果如下
                </Typography>
            </Typography>

            {/* 加载中状态 */}
            {loading ? (
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        height: "200px", // 设定固定高度
                    }}
                >
                    <CircularProgress color="secondary" />
                </Box>
            ) : searchResults.length > 0 ? (

                <SongListShow SongData={searchResults}></SongListShow>
                
            ) : (
                <Typography
                    sx={{ color: "#ccc", textAlign: "center", marginTop: 2 }}
                >
                    暂无与“{searchContent}”匹配的结果。
                </Typography>
            )}
        </Box>
    );
};

export default SearchResultsPage;
