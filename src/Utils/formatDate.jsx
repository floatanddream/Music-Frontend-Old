
const formatDate = (isoTime) => {
    const date = new Date(isoTime);
    return date.toISOString().split("T")[0];
  };
export default formatDate;