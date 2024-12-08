// 格式化歌曲时长
const formatDuration = (seconds) => {
    if (!seconds || isNaN(seconds)) return "0:00"; // 防止空值或无效值
    const minutes = Math.floor(seconds / 60); // 分钟数
    const remainingSeconds = Math.floor(seconds % 60); // 秒数（忽略小数部分）
    // 使用 padStart 确保秒数始终是两位
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
};

export default formatDuration;