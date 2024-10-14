import "./NavBar.css"
import React, { useState } from "react";
import SearchIcon from '@mui/icons-material/Search';
import HighlightOffTwoToneIcon from '@mui/icons-material/HighlightOffTwoTone'; //删除按钮
import myDebounce from "../Utils/deBounce";





//搜索功能
function SearchBar() {

    //搜索内容
    const [searchContent, setSearchContent] = useState("");
    //搜索框的输入事件
    function onSearchInput(event) {
        setSearchContent(event.target.value);
        console.log(searchContent);
    }

    //删除按钮逻辑
    const [isHover,setIsHover] = useState(false)
    //鼠标悬停时，显示删除按钮
    function onMouseEnterBar()
    {
        setIsHover(true)
    };
    //鼠标离开时，隐藏删除按钮
    function onMouseLeaveBar()
    {
        setIsHover(false)
    };
    return (
        <>
            <div id="search" 
                onMouseEnter={onMouseEnterBar}
                onMouseLeave={onMouseLeaveBar}>
                {/* 搜索图标 */}
                <SearchIcon sx={{ color: "rgba(255,255,255,0.5)", fontSize: 20, marginLeft: 1.5 }}></SearchIcon>
                {/* 输入框 */}
                <input 
                type="text"
                value={searchContent}
                onChange={onSearchInput}
                id="search-input" placeholder="风的声音" ></input>
                {/* 清除栏 */}
                {isHover && 
                (<HighlightOffTwoToneIcon sx={{ color: "rgba(255,255,255,0.5)", margin: 1 ,cursor: "pointer"}}
                onClick={() => setSearchContent("")}
                />
                )}
            </div>
        </>
    )
}

function UserControl()
{
    return (
        <>
            <div id="user-control">
                <div id="user-avatar-container">
                    <img src="https://p1.music.126.net/lE3-1vHK8_nSjimh9WEQKw==/109951168848074408.jpg"></img>    
                </div>
                <div id="user-name">
                    <span>未登录</span>
                </div>
            </div>
        </>
    )
}



function NavBar() {

    return (
        <>
            {/* 页面的Nav条 */}
            <div className="Pages-Nav">
                <nav id="Nav-Bar">
                    {/* Nav条的左边元素 */}
                    <div id="Bar-Left">
                        <div id="logo">
                            <img src="https://p1.music.126.net/lE3-1vHK8_nSjimh9WEQKw==/109951168848074408.jpg"></img>
                            <span>Toxic音乐</span>
                        </div>
                        {/* 搜索功能 */}
                        <SearchBar></SearchBar>
                    </div>
                    <div id="Bar-Right">
                        {/* 用户控制 */}
                        <UserControl></UserControl>
                    </div>
                </nav>
            </div>
        </>
    )
}
export default NavBar;