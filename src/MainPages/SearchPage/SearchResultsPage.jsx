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
                <TableContainer
                    component={Paper}
                    sx={{
                        backgroundColor: "rgba(0,0,0, 0.5)",
                        borderRadius: 3,
                        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)",
                        overflow: "hidden",
                    }}
                >
                    <Table
                        sx={{
                            "& .MuiTableCell-root": {
                                padding: "4px 8px", // 减少内边距
                                borderBottom: "none", // 去掉分割线
                            },
                            "& .MuiTableRow-root": {
                                height: 48, // 行高度更小
                            },
                        }}
                        aria-label="搜索结果表格"
                    >
                        <TableHead>
                            <TableRow
                                sx={{
                                    backgroundColor: "rgba(0, 0, 0, 0.3)",
                                    height: 48,
                                }}
                            >
                                <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>封面</TableCell>
                                <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>标题</TableCell>
                                <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>歌手</TableCell>
                                <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>专辑</TableCell>
                                <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>时长</TableCell>
                                <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>操作</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {searchResults.map((result) => (
                                <TableRow
                                    key={result.songId}
                                    sx={{
                                        backgroundColor: "rgba(255, 255, 255, 0.05)",
                                        borderRadius: 2,
                                        transition: "background-color 0.3s",
                                        "&:hover": {
                                            backgroundColor: "rgba(255, 255, 255, 0.15)",
                                        },
                                    }}
                                >
                                    {/* 音乐封面 */}
                                    <TableCell>
                                        <Avatar
                                            src={`http://${Settings.Server_Host}:9000/songpicture/Songs-Pic-x1024/${result.picFilename}`}
                                            alt={result.title}
                                            variant="square"
                                            sx={{ width: 32, height: 32, borderRadius: 1 }} // 更小的封面
                                        />
                                    </TableCell>
                                    {/* 标题 */}
                                    <TableCell sx={{ color: "#fff", fontSize: "0.9rem", fontWeight: "bold" }}>
                                        {result.title}
                                    </TableCell>
                                    {/* 歌手 */}
                                    <TableCell sx={{ color: "#ccc", fontSize: "0.8rem" }}>
                                        {result.artist}
                                    </TableCell>
                                    {/* 专辑 */}
                                    <TableCell sx={{ color: "#ccc", fontSize: "0.8rem" }}>
                                        {result.album}
                                    </TableCell>
                                    {/* 时长 */}
                                    <TableCell sx={{ color: "#ccc", fontSize: "0.8rem" }}>
                                        {formatDuration(result.duration)}
                                    </TableCell>
                                    {/* 操作按钮 */}
                                    <TableCell>
                                        <IconButton
                                            variant="contained"
                                            
                                            size="small"
                                            onClick={() => insertNext(result.songId)}
                                            sx={{
                                                padding: "2px 8px", // 更小的按钮
                                                marginRight: 1,
                                                borderRadius: 2,
                                                textTransform: "none",
                                                fontSize: "0.8rem",
                                                color:"#fff"
                                            }}
                                        >
                                            <PlaylistAdd></PlaylistAdd>
                                        </IconButton>
                                        {/* 爱心按钮 */}
                                        <Button
                                            onClick={() => {
                                                if (userLikes.includes(result.songId)) {
                                                    unlikeSong(result.songId); // 取消喜欢
                                                } else {
                                                    likeSong(result.songId); // 添加喜欢
                                                }
                                            }}
                                            sx={{
                                                minWidth: "32px",
                                                padding: "4px",
                                            }}
                                        >
                                            {userLikes.includes(result.songId) ? (
                                                <Favorite sx={{ color: "red" }} /> // 红心：已喜欢
                                            ) : (
                                                <FavoriteBorder sx={{ color: "#ccc" }} /> // 空心：未喜欢
                                            )}
                                        </Button>
                                    </TableCell>

                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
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
