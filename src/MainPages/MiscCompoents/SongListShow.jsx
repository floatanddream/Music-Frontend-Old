import { useEffect, useState } from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Button,
    Avatar,
    IconButton,
    TableSortLabel,
} from "@mui/material";
import { Settings } from "../../WebMisc/Setting";
import formatDuration from "../../Utils/formatDuration";
import { Favorite, FavoriteBorder, PlaylistAdd } from "@mui/icons-material";
import { useUser } from "../../WebMisc/UserProvider";
import { usePlayer } from "../../WebMisc/PlayerProvider";
import AddToPlaylistDialog from "../Playlist/AddToPlaylistDialog";
import { useDialog } from "../../WebMisc/DialogProvider";
export default function SongListShow({ SongData }) {
    

    if(!SongData) return null;
    const { insertNext } = usePlayer();
    const { likeSong, unlikeSong, userLikes } = useUser();

    // 定义排序状态
    const [sortConfig, setSortConfig] = useState({
        field: "title", // 默认排序字段
        direction: "asc", // 默认升序
    });
    const { openDialog, closeDialog } = useDialog();
    //添加歌曲到播放列表对话框
    const handleOpenDialog = (song) => {
        openDialog(
          <AddToPlaylistDialog
            songID={song}
            onClose={closeDialog}
          />
        );
      };


    // 排序逻辑
    const sortedData = [...SongData].sort((a, b) => {
        if (a[sortConfig.field] < b[sortConfig.field]) {
            return sortConfig.direction === "asc" ? -1 : 1;
        }
        if (a[sortConfig.field] > b[sortConfig.field]) {
            return sortConfig.direction === "asc" ? 1 : -1;
        }
        return 0;
    });

    // 切换排序状态
    const handleSort = (field) => {
        setSortConfig((prev) => ({
            field,
            direction: prev.field === field && prev.direction === "asc" ? "desc" : "asc",
        }));
    };

    return (
        <>
        <TableContainer
            component={Paper}
            sx={{
                backgroundColor: "rgba(0, 0, 0, 0.5)",
                borderRadius: 3,
                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.3)",
                overflow: "hidden",
                animation: "fadeIn 0.8s ease-in-out",
                "@keyframes fadeIn": {
                    "0%": { opacity: 0 },
                    "100%": { opacity: 1 },
                },
            }}
        >
            <Table
                sx={{
                    "& .MuiTableCell-root": {
                        padding: "6px 12px",
                        borderBottom: "none",
                    },
                    "& .MuiTableRow-root": {
                        height: 56,
                        transition: "background-color 0.3s",
                        "&:hover": {
                            backgroundColor: "rgba(255, 255, 255, 0.1)",
                        },
                    },
                }}
                aria-label="搜索结果表格"
            >
                <TableHead>
                    <TableRow
                        sx={{
                            backgroundColor: "rgba(0, 0, 0, 0.3)",
                            height: 56,
                        }}
                    >
                        <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>封面</TableCell>
                        <TableCell
                            sx={{ color: "#fff", fontWeight: "bold", cursor: "pointer" }}
                            onClick={() => handleSort("title")}
                        >
                            <TableSortLabel
                            sx={{
                                    transition: "0.3",
                                    "&.MuiTableSortLabel-root": {
                                        color: "#fff", // 默认颜色
                                    },

                                    "&.MuiTableSortLabel-active": {
                                        color: "#07ffe0", // 激活时的颜色
                                    },
                                    "&.MuiTableSortLabel-root.MuiTableSortLabel-root:hover": {
                                        color: "#07ffe0", // 悬停时的颜色
                                    },
                                }
                                }
                                active={sortConfig.field === "title"}
                                direction={sortConfig.direction}
                            >
                                标题
                            </TableSortLabel>
                        </TableCell>
                        <TableCell
                            sx={{ color: "#fff", fontWeight: "bold", cursor: "pointer" }}
                            onClick={() => handleSort("artist")}
                        >
                            <TableSortLabel
                            sx={{
                                    transition: "0.3",
                                    "&.MuiTableSortLabel-root": {
                                        color: "#fff", // 默认颜色
                                    },

                                    "&.MuiTableSortLabel-active": {
                                        color: "#07ffe0", // 激活时的颜色
                                    },
                                    "&.MuiTableSortLabel-root.MuiTableSortLabel-root:hover": {
                                        color: "#07ffe0", // 悬停时的颜色
                                    },
                                }
                                }
                                active={sortConfig.field === "artist"}
                                direction={sortConfig.direction}
                            >
                                歌手
                            </TableSortLabel>
                        </TableCell>
                        <TableCell
                            sx={{ color: "#fff", fontWeight: "bold", cursor: "pointer" }}
                            onClick={() => handleSort("album")}
                        >
                            <TableSortLabel
                            sx={{
                                    transition: "0.3",
                                    "&.MuiTableSortLabel-root": {
                                        color: "#fff", // 默认颜色
                                    },

                                    "&.MuiTableSortLabel-active": {
                                        color: "#07ffe0", // 激活时的颜色
                                    },
                                    "&.MuiTableSortLabel-root.MuiTableSortLabel-root:hover": {
                                        color: "#07ffe0", // 悬停时的颜色
                                    },
                                }
                                }
                                active={sortConfig.field === "album"}
                                direction={sortConfig.direction}
                            >
                                专辑
                            </TableSortLabel>
                        </TableCell>
                        <TableCell
                            sx={{ color: "#fff", fontWeight: "bold", cursor: "pointer" }}
                            onClick={() => handleSort("duration")}
                        >
                            <TableSortLabel
                                sx={{
                                    transition: "0.3",
                                    "&.MuiTableSortLabel-root": {
                                        color: "#fff", // 默认颜色
                                    },

                                    "&.MuiTableSortLabel-active": {
                                        color: "#07ffe0", // 激活时的颜色
                                    },
                                    "&.MuiTableSortLabel-root.MuiTableSortLabel-root:hover": {
                                        color: "#07ffe0", // 悬停时的颜色
                                    },
                                }
                                }

                                active={sortConfig.field === "duration"}
                                direction={sortConfig.direction}
                            >
                                时长
                            </TableSortLabel>
                        </TableCell>
                        <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>操作</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {sortedData.map((result, index) => (
                        <TableRow
                            key={result.songId}
                            sx={{
                                animation: `slideIn 0.5s ease ${index * 0.1}s`,
                                "@keyframes slideIn": {
                                    "0%": { transform: "translateY(10px)", opacity: 0 },
                                    "100%": { transform: "translateY(0)", opacity: 1 },
                                },
                            }}
                        >
                            {/* 封面图片 */}
                            <TableCell>
                                <Avatar
                                    src={`http://${Settings.Server_Host}:9000/songpicture/Songs-Pic-x1024/${result.picFilename}`}
                                    alt={result.title}
                                    variant="square"
                                    sx={{
                                        width: 40,
                                        height: 40,
                                        borderRadius: 1,
                                        transition: "transform 0.3s",
                                        "&:hover": {
                                            transform: "scale(1.2)",
                                        },
                                    }}
                                />
                            </TableCell>
                            {/* 标题 */}
                            <TableCell
                                sx={{
                                    color: "#fff",
                                    fontSize: "1rem",
                                    fontWeight: "bold",
                                    background: "#fff",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    animation: "gradientMove 5s infinite",
                                    "@keyframes gradientMove": {
                                        "0%": { backgroundPosition: "0% 50%" },
                                        "50%": { backgroundPosition: "100% 50%" },
                                        "100%": { backgroundPosition: "0% 50%" },
                                    },
                                }}
                            >
                                {result.title}
                            </TableCell>
                            {/* 歌手 */}
                            <TableCell sx={{ color: "#ccc", fontSize: "0.9rem" }}>
                                {result.artist}
                            </TableCell>
                            {/* 专辑 */}
                            <TableCell sx={{ color: "#ccc", fontSize: "0.9rem" }}>
                                {result.album}
                            </TableCell>
                            {/* 时长 */}
                            <TableCell sx={{ color: "#ccc", fontSize: "0.9rem" }}>
                                {formatDuration(result.duration)}
                            </TableCell>
                            {/* 操作 */}
                            <TableCell>
                                <IconButton
                                    onClick={() => handleOpenDialog(result.songId)}
                                    sx={{
                                        color: "#fff",
                                        transition: "transform 0.3s",
                                        "&:hover": {
                                            transform: "scale(1.1)",
                                        },
                                    }}
                                >
                                    <PlaylistAdd />
                                </IconButton>
                                <Button
                                    onClick={() =>
                                        userLikes.includes(result.songId)
                                            ? unlikeSong(result.songId)
                                            : likeSong(result.songId)
                                    }
                                    sx={{
                                        minWidth: "32px",
                                        padding: "4px",
                                    }}
                                >
                                    {userLikes.includes(result.songId) ? (
                                        <Favorite sx={{ color: "red" }} />
                                    ) : (
                                        <FavoriteBorder sx={{ color: "#ccc" }} />
                                    )}
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>

        </>
    );
}
