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
} from "@mui/material";
import { useLocation } from "react-router-dom";
import { usePlayer } from "../../WebMisc/PlayerProvider";
import { useAlert } from "../../WebMisc/AlertProvider";
import { Settings } from "../../WebMisc/Setting";
import formatDuration from "../../Utils/formatDuration";

const SearchResultsPage = () => {
    const { showAlert } = useAlert();
    const { insertNext } = usePlayer();
    const location = useLocation();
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
                padding: 4,
                backgroundColor: "rgba(255, 255, 255, 0.1)",
                borderRadius: 3,
                maxWidth: "90%",
                margin: "auto",
                marginTop: 4,
            }}
        >
            <Typography
                variant="h4"
                sx={{ color: "#fff", textAlign: "center", fontWeight: "bold", marginBottom: 2 }}
            >
                {searchContent}
                <Typography
                    variant="caption"
                    sx={{ color: "rgba(255,255,255,0.5)", textAlign: "center", fontWeight: "bold", marginBottom: 0 }}
                >
                    的搜索结果如下
                </Typography>
            </Typography>



            {searchResults.length > 0 ? (
                <TableContainer
                    component={Paper}
                    sx={{
                        backgroundColor: "rgba(255, 255, 255, 0.1)",
                        borderRadius: 3,
                        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)",
                        overflow: "hidden",
                    }}
                >
                    <Table
                        sx={{
                            "& .MuiTableCell-root": {
                                borderBottom: "none", // 去掉分割线
                            },
                        }}
                        aria-label="搜索结果表格"
                    >
                        <TableHead>
                            <TableRow
                                sx={{
                                    backgroundColor: "rgba(0, 0, 0, 0.0)",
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
                                            sx={{ width: 48, height: 48, borderRadius: 50 }}
                                        />
                                    </TableCell>
                                    {/* 标题 */}
                                    <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
                                        {result.title}
                                    </TableCell>
                                    {/* 歌手 */}
                                    <TableCell sx={{ color: "#ccc" }}>{result.artist}</TableCell>
                                    {/* 专辑 */}
                                    <TableCell sx={{ color: "#ccc" }}>{result.album}</TableCell>
                                    {/* 时长 */}
                                    <TableCell sx={{ color: "#ccc" }}>
                                        {formatDuration(result.duration)}
                                    </TableCell>
                                    {/* 操作按钮 */}
                                    <TableCell>
                                        <Button
                                            variant="contained"
                                            color="secondary"
                                            size="small"
                                            onClick={() => insertNext(result.songId)}
                                            sx={{
                                                marginRight: 1,
                                                borderRadius: 2,
                                                textTransform: "none",
                                            }}
                                        >
                                            加入播放
                                        </Button>
                                        <Button
                                            variant="outlined"
                                            color="primary"
                                            size="small"
                                            onClick={() =>
                                                showAlert(
                                                    "info",
                                                    `已选择歌曲：${result.title}`

                                                )
                                            }
                                            sx={{
                                                borderRadius: 2,
                                                textTransform: "none",
                                            }}
                                        >
                                            查看详情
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
