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

export default function SongListShow({ SongData, playListID, onReFetch }) {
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

    const truncateText = (text, limit) => {
        return text.length > limit ? `${text.slice(0, limit)}...` : text;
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
                                <TableSortLabel
                                    active={sortConfig.field === "artist"}
                                    direction={sortConfig.direction}
                                    sx={{ color: "#fff" }}
                                >
                                    歌手
                                </TableSortLabel>
                            </TableCell>
                            <TableCell
                                sx={{ color: "#fff", fontWeight: "bold", cursor: "pointer" }}
                                onClick={() => handleSort("album")}
                            >
                                <TableSortLabel
                                    active={sortConfig.field === "album"}
                                    direction={sortConfig.direction}
                                    sx={{ color: "#fff" }}
                                >
                                    专辑
                                </TableSortLabel>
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
                                }}>

                                <TableCell
                                >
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
                                    <Tooltip title={result.artist} arrow>
                                        <span>{truncateText(result.artist, 30)}</span>
                                    </Tooltip>
                                </TableCell>
                                <TableCell sx={{ color: "#ccc" }}>
                                    <Tooltip title={result.album} arrow>
                                        <span>{truncateText(result.album, 20)}</span>
                                    </Tooltip>
                                </TableCell>
                                <TableCell sx={{ color: "#ccc" }}>{formatDuration(result.duration)}</TableCell>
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
                        <PlaylistAdd sx={{ marginRight: 1 }} /> 添加到歌单
                    </MenuItem>
                    <MenuItem onClick={() => handleOpenRemoveFromPlaylistDialog(currentSong.songId)}>
                        <Delete sx={{ marginRight: 1 }} /> 删除歌曲
                    </MenuItem>
                </Menu>
            ) : null}
        </>
    );
}
