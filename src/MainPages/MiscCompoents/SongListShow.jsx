import { useState } from "react";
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
    Menu,
    MenuItem,
    Tooltip,
} from "@mui/material";
import {
    MoreVert,
    Favorite,
    FavoriteBorder,
    PlaylistAdd,
    Delete,
} from "@mui/icons-material";
import { Settings } from "../../WebMisc/Setting";
import formatDuration from "../../Utils/formatDuration";
import { useUser } from "../../WebMisc/UserProvider";
import { usePlayer } from "../../WebMisc/PlayerProvider";
import AddToPlaylistDialog from "../Playlist/AddToPlaylistDialog";
import { useDialog } from "../../WebMisc/DialogProvider";
import RemoveFromPlaylistDialog from "../Playlist/RemoveFromPlaylistDialog";
import { useNavigate } from "react-router-dom";

export default function SongListShow({ SongData, playListID, onReFetch }) {
    const navigate = useNavigate();
    if (!SongData) return null;

    const { insertNext } = usePlayer();
    const { likeSong, unlikeSong, userLikes } = useUser();

    const [sortConfig, setSortConfig] = useState({
        field: "title", // 默认排序字段
        direction: "asc", // 默认升序
    });

    const { openDialog, closeDialog } = useDialog();

    const handleOpenAddToPlaylistDialog = (song) => {
        openDialog(
            <AddToPlaylistDialog songID={song} onClose={closeDialog} />
        );
    };

    const handleOpenRemoveFromPlaylistDialog = (song) => {
        openDialog(
            <RemoveFromPlaylistDialog
                songID={song}
                onClose={closeDialog}
                playlistId={playListID}
                onReFetch={onReFetch}
            />
        );
    };

    const [menuAnchor, setMenuAnchor] = useState(null);
    const [currentSong, setCurrentSong] = useState(null);

    const handleSort = (field) => {
        setSortConfig((prev) => ({
            field,
            direction:
                prev.field === field && prev.direction === "asc"
                    ? "desc"
                    : "asc",
        }));
    };

    const sortedData = [...SongData].sort((a, b) => {
        const valueA = a[sortConfig.field];
        const valueB = b[sortConfig.field];

        const parsedValueA =
            sortConfig.field === "duration" ? parseInt(valueA, 10) : valueA;
        const parsedValueB =
            sortConfig.field === "duration" ? parseInt(valueB, 10) : valueB;

        if (parsedValueA < parsedValueB) {
            return sortConfig.direction === "asc" ? -1 : 1;
        }
        if (parsedValueA > parsedValueB) {
            return sortConfig.direction === "asc" ? 1 : -1;
        }
        return 0;
    });

    const handleMenuOpen = (event, song) => {
        setMenuAnchor(event.currentTarget);
        setCurrentSong(song);
    };

    const handleMenuClose = () => {
        setMenuAnchor(null);
        setCurrentSong(null);
    };

    // truncateText 函数：限制单个歌手名称字符数
const truncateText = (text, maxLength) => {
    if (text.length > maxLength) {
        return text.substring(0, maxLength) + "...";
    }
    return text;
};

const renderArtists = (artists, maxTotalLength = 30) => {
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

    const renderAlbums = (albums) => {
        return albums.map((album) => (
            <Tooltip key={album.albumId} title={album.albumName} arrow>
                <a
                    onClick={()=>navigate(`/album?id=${album.albumId}`)}
                    style={{
                        color: "#ccc",
                        textDecoration: "none",
                    }}
                >
                    {truncateText(album.albumName, 15)}
                </a>
            </Tooltip>
        ));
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
                                    active={sortConfig.field === "title"}
                                    direction={sortConfig.direction}
                                    sx={{ color: "#fff" }}
                                >
                                    标题
                                </TableSortLabel>
                            </TableCell>
                            <TableCell
                                sx={{ color: "#fff", fontWeight: "bold", cursor: "pointer" }}
                                onClick={() => handleSort("artist")}
                            >
                                歌手
                            </TableCell>
                            <TableCell
                                sx={{ color: "#fff", fontWeight: "bold", cursor: "pointer" }}
                                onClick={() => handleSort("album")}
                            >
                                专辑
                            </TableCell>
                            <TableCell
                                sx={{ color: "#fff", fontWeight: "bold", cursor: "pointer" }}
                                onClick={() => handleSort("duration")}
                            >
                                <TableSortLabel
                                    active={sortConfig.field === "duration"}
                                    direction={sortConfig.direction}
                                    sx={{ color: "#fff" }}
                                >
                                    时长
                                </TableSortLabel>
                            </TableCell>
                            <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>操作</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {sortedData.map((result) => (
                            <TableRow
                                onDoubleClick={() => insertNext(result.songId)}
                                key={result.songId}
                                sx={{
                                    cursor: "pointer", // 鼠标样式
                                }}
                            >
                                <TableCell>
                                    <Avatar
                                        src={`http://${Settings.Server_Host}:9000/songpicture/Songs-Pic-x1024/${result.picFilename}`}
                                        alt={result.title}
                                        variant="square"
                                        sx={{
                                            width: 40,
                                            height: 40,
                                            borderRadius: 1,
                                        }}
                                    />
                                </TableCell>
                                <TableCell sx={{ color: "#fff" }}>
                                    <Tooltip title={result.title} arrow>
                                        <span>{truncateText(result.title, 30)}</span>
                                    </Tooltip>
                                </TableCell>
                                <TableCell sx={{ color: "#ccc" }}>
                                    {renderArtists(result.artists)}
                                </TableCell>
                                <TableCell sx={{ color: "#ccc" }}>
                                    {renderAlbums(result.albums)}
                                </TableCell>
                                <TableCell sx={{ color: "#ccc" }}>
                                    {formatDuration(result.duration)}
                                </TableCell>
                                <TableCell>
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
                                    <IconButton
                                        onClick={(event) => handleMenuOpen(event, result)}
                                        sx={{ color: "#fff" }}
                                    >
                                        <MoreVert />
                                    </IconButton>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            {/* 操作菜单 */}
            {currentSong ? (
                <Menu
                    anchorEl={menuAnchor}
                    open={Boolean(menuAnchor)}
                    onClose={handleMenuClose}
                >
                    <MenuItem onClick={() => handleOpenAddToPlaylistDialog(currentSong.songId)}>
                        <PlaylistAdd sx={{ marginRight: "8px" }} /> 添加到播放列表
                    </MenuItem>
                    {playListID && (
                        <MenuItem
                            onClick={() =>
                                handleOpenRemoveFromPlaylistDialog(currentSong.songId)
                            }
                        >
                            <Delete sx={{ marginRight: "8px" }} /> 从播放列表移除
                        </MenuItem>
                    )}
                </Menu>
            ) : null}
        </>
    );
}
