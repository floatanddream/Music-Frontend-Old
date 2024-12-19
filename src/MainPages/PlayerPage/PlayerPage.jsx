import { usePlayerPage } from "../../WebMisc/PlayerPageProvider";
function PlayerPage() {
    const {setIsPlayerPageOpen}=usePlayerPage();
    return(
        <>
            <button
            onClick={()=>setIsPlayerPageOpen(false)}
            style={{
              marginTop: "20px",
              padding: "10px 20px",
              backgroundColor: "#ff4757",
              color: "#fff",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            返回主页面
          </button>
        </>
    )
}
export default PlayerPage;