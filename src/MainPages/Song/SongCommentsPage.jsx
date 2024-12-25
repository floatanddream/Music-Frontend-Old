import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";
import {
    Avatar,
    Box,
    Button,
    CircularProgress,
    Divider,
    IconButton,
    List,
    ListItem,
    ListItemAvatar,
    ListItemText,
    TextField,
    Typography,
} from "@mui/material";
import { PlayArrow } from "@mui/icons-material";
import SendIcon from "@mui/icons-material/Send";
import ReplyIcon from "@mui/icons-material/Reply";
import { Settings } from "../../WebMisc/Setting";
import renderArtists from "../MiscCompoents/renderArtists";
import renderAlbums from "../MiscCompoents/renderAlbums";
import { usePlayer } from "../../WebMisc/PlayerProvider";


function SongCommentsPage() {
    const [searchParams] = useSearchParams();

    const id = searchParams.get("id");

    const [song, setSong] = useState(null); // 歌曲详情
    const [comments, setComments] = useState([]); // 评论列表
    const [newComment, setNewComment] = useState(""); // 新评论内容
    const [replyContent, setReplyContent] = useState(""); // 嵌套回复内容
    const [activeReply, setActiveReply] = useState(null); // 当前激活的回复框
    const [loading, setLoading] = useState(true); // 是否加载中
    const navigate = useNavigate();
    const { insertNext } = usePlayer();

    // 获取歌曲详情和评论
    useEffect(() => {
        const fetchSongAndComments = async () => {
            try {
                setLoading(true);

                const [songRes, commentsRes] = await Promise.all([
                    axios.get(`http://${Settings.Server_Host}:7777/api/songs/${id}`),
                    axios.get(`http://${Settings.Server_Host}:7777/api/comments`, {
                        params: { relatedId: id, type: "song" },
                    }),
                ]);

                setSong(songRes.data.data[0]);
                setComments(commentsRes.data.data);
            } catch (error) {
                console.error("加载失败:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchSongAndComments();
    }, [id]);

    // 提交评论
    const handleCommentSubmit = async () => {
        if (!newComment.trim()) return;

        try {
            await axios.post(
                `http://${Settings.Server_Host}:7777/api/comments`,
                { type: "song", content: newComment },
                { params: { relatedId: id }, headers: { Authorization: localStorage.getItem("authToken") } }
            );

            setNewComment("");
            const res = await axios.get(`http://${Settings.Server_Host}:7777/api/comments`, {
                params: { relatedId: id, type: "song" },
            });
            setComments(res.data.data);
        } catch (error) {
            console.error("提交评论失败:", error);
        }
    };

    // 提交嵌套回复
    const handleReplySubmit = async (commentId) => {
        if (!replyContent.trim()) return;

        try {
            await axios.post(
                `http://${Settings.Server_Host}:7777/api/comments/${commentId}/replies`,
                { content: replyContent },
                { headers: { Authorization: localStorage.getItem("authToken") } }
            );

            setReplyContent("");
            setActiveReply(null);

            const res = await axios.get(`http://${Settings.Server_Host}:7777/api/comments`, {
                params: { relatedId: id, type: "song" },
            });
            setComments(res.data.data);
        } catch (error) {
            console.error("提交回复失败:", error);
        }
    };

    return (
        <Box sx={{ padding: 3 }}>
            {song && (
                <Box sx={{ display: "flex", alignItems: "center", marginBottom: 3 }}>
                    <Avatar
                        src={song.coverUrl}
                        alt={song.title}
                        sx={{ width: 100, height: 100, marginRight: 2 }}
                    />
                    <Box sx={{
                        marginLeft: 3,
                        flex: 1,
                        display: "flex",
                        flexDirection: "column",
                    }}>
                        <Typography variant="h5" sx={{ color: "#fff", fontWeight: "bold" }}>
                            {song.title}
                        </Typography>
                        <Typography variant="caption" sx={{ color: "#ccc" }}>
                            歌手：{renderArtists(song.artists, 30, navigate)}
                        </Typography>
                        <Typography variant="caption" sx={{ color: "#ccc" }}>
                            专辑： {renderAlbums(song.albums, navigate)}
                        </Typography>

                        <IconButton

                            variant="contained"
                            color="primary"
                            onClick={() => insertNext(song.songId)}
                            sx={{
                                width:"10%",
                                marginTop: 1,
                                borderRadius: 3,
                                textAlign: "center",
                                backgroundColor: "#ce1d1da1",
                                color: "#fff",
                                fontWeight: "bold",
                                textTransform: "none",
                                fontSize: "0.9rem",
                                boxShadow: "0 4px 6px rgba(0, 0, 0, 0.2)",
                                ":hover": {
                                    backgroundColor: "#ce1d1d",
                                },
                            }}
                        >
                            <PlayArrow fontSize="small" />
                            播放
                        </IconButton>
                    </Box>
                </Box>
            )}

            <Divider sx={{ borderColor: "rgba(255, 255, 255, 0.2)", marginY: 2 }} />

            <Box sx={{ display: "flex", alignItems: "center", marginBottom: 2 }}>
                <TextField
                    fullWidth
                    variant="outlined"
                    placeholder="发表评论..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    sx={{ backgroundColor: "#fff", borderRadius: 2 }}
                />
                <IconButton
                    color="primary"
                    onClick={handleCommentSubmit}
                    sx={{ marginLeft: 1 }}
                >
                    <SendIcon />
                </IconButton>
            </Box>

            <Typography variant="h6" sx={{ color: "#fff", marginBottom: 2 }}>
                评论列表({comments.length})
            </Typography>

            {loading ? (
                <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: 200 }}>
                    <CircularProgress color="inherit" />
                </Box>
            ) : comments.length === 0 ? (
                <Typography sx={{ color: "#ccc", textAlign: "center" }}>
                    暂无评论，快来抢沙发吧！
                </Typography>
            ) : (
                <List>
                    {comments.map((comment) => (
                        <Box key={comment.id} sx={{ marginBottom: 3 }}>
                            <ListItem alignItems="flex-start">
                                <ListItemAvatar>
                                    <Avatar
                                        src={
                                            comment.userPicFileName
                                                ? `http://${Settings.Server_Host}:9000/userpicture/User-Pic-x1024/${comment.userPicFileName}`
                                                : null
                                        }
                                    />
                                </ListItemAvatar>
                                <ListItemText
                                    primary={
                                        <Box>
                                            <Typography
                                                onClick={() => navigate(`/userprofile?id=${comment.userId}`)}
                                                sx={{
                                                    color: "#1E90FF",
                                                    fontWeight: "bold",
                                                    display: "inline-block",
                                                    marginRight: 1,
                                                }}
                                            >
                                                {comment.userName}
                                            </Typography>
                                            <Box>
                                                <Typography sx={{ color: "#fff", display: "inline-block" }}>
                                                    {comment.content}
                                                </Typography>
                                            </Box>
                                        </Box>
                                    }
                                    secondary={
                                        <Typography sx={{ color: "#bbb", fontSize: "0.85rem" }}>
                                            {new Date(comment.createdAt).toLocaleString()}
                                        </Typography>
                                    }
                                />
                            </ListItem>

                            {/* 嵌套回复 */}
                            {comment.replies.map((reply) => (
                                <ListItem
                                    key={reply.replyId}
                                    sx={{ paddingLeft: 8 }}
                                    alignItems="flex-start"
                                >
                                    <ListItemAvatar>
                                        <Avatar
                                            src={
                                                reply.userPicFileName
                                                    ? `http://${Settings.Server_Host}:9000/userpicture/User-Pic-x1024/${reply.userPicFileName}`
                                                    : null
                                            }
                                        />
                                    </ListItemAvatar>
                                    <ListItemText
                                        primary={
                                            <Box>
                                                <Typography
                                                onClick={() => navigate(`/userprofile?id=${reply.userId}`)}
                                                    sx={{
                                                        color: "#1E90FF",
                                                        fontWeight: "bold",
                                                        display: "inline-block",
                                                        marginRight: 1,
                                                    }}
                                                >
                                                    {reply.userName}
                                                </Typography>
                                                <Box>
                                                    <Typography sx={{ color: "#fff", display: "inline-block" }}>
                                                        {reply.content}
                                                    </Typography>
                                                </Box>
                                            </Box>
                                        }
                                        secondary={
                                            <Typography sx={{ color: "#bbb", fontSize: "0.85rem" }}>
                                                {new Date(reply.createdAt).toLocaleString()}
                                            </Typography>
                                        }
                                    />
                                </ListItem>
                            ))}

                            {/* 回复框 */}
                            <Box sx={{ display: "flex", alignItems: "center", paddingLeft: 8 }}>
                                {activeReply === comment.id ? (
                                    <>
                                        <TextField
                                            fullWidth
                                            variant="outlined"
                                            placeholder="回复评论..."
                                            value={replyContent}
                                            onChange={(e) => setReplyContent(e.target.value)}
                                            sx={{
                                                backgroundColor: "#fff",
                                                borderRadius: 2,
                                                marginRight: 1,
                                            }}
                                        />
                                        <IconButton
                                            color="primary"
                                            onClick={() => handleReplySubmit(comment.id)}
                                        >
                                            <SendIcon />
                                        </IconButton>
                                    </>
                                ) : (
                                    <Button
                                        startIcon={<ReplyIcon />}
                                        onClick={() => setActiveReply(comment.id)}
                                        sx={{ color: "#1db954", textTransform: "none" }}
                                    >
                                        回复
                                    </Button>
                                )}
                            </Box>

                            <Divider sx={{ borderColor: "rgba(255, 255, 255, 0.2)", marginY: 2 }} />
                        </Box>
                    ))}
                </List>
            )}
        </Box>
    );
}

export default SongCommentsPage;
