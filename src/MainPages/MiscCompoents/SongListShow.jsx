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
    Button,
    Avatar,

    IconButton,
} from "@mui/material";
import { Settings } from "../../WebMisc/Setting";
import formatDuration from "../../Utils/formatDuration";
import { Favorite, FavoriteBorder, PlaylistAdd } from "@mui/icons-material";
import { useUser } from "../../WebMisc/UserProvider";
import { usePlayer } from "../../WebMisc/PlayerProvider";



export default function SongListShow({ SongData }) {
    const { insertNext } = usePlayer();
    const { likeSong,//喜欢歌曲传入id
        unlikeSong,//取消喜欢歌曲传入id
        userLikes } = useUser(); //userLikes为id数组 


    return (
        <>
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
                        {SongData.map((result) => (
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
                                            color: "#fff"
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
        </>
    )
}