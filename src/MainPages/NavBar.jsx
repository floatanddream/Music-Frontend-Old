import "./NavBar.css"
import React, { useState,useCallback,useEffect} from "react";
import HighlightOffTwoToneIcon from '@mui/icons-material/HighlightOffTwoTone'; //删除按钮
import myDebounce from "../Utils/deBounce";
import SearchAppBar from "./NavBarComponents/SearchBar";
import Alert from '@mui/material/Alert';
import CheckIcon from '@mui/icons-material/Check';
import UserControl from "./NavBarComponents/UserControl";
import { AppBar, Toolbar, Typography, Box, Avatar, InputBase, IconButton } from "@mui/material";



function NavBar() {

    return (
        <>
            {/* 页面的Nav条 */}
            <div className="Pages-Nav">
                <nav id="Nav-Bar">
                    {/* Nav条的左边元素 */}
                    <div id="Bar-Left">
                        {/* <div id="logo">
                            <img src="https://p1.music.126.net/lE3-1vHK8_nSjimh9WEQKw==/109951168848074408.jpg"></img>
                            <span>Toxic音乐</span>
                        </div> */}

                        <SearchAppBar></SearchAppBar>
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