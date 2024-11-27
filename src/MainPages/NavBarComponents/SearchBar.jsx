import React, { useState,useCallback,useEffect} from "react";
import { styled, alpha, hexToRgb } from '@mui/material/styles';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import InputBase from '@mui/material/InputBase';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';

const Search = styled('div')(({ theme }) => ({
    position: 'relative',
    borderRadius: theme.shape.borderRadius,
    backgroundColor: '#2f2f2f',
    '&:hover': {
      backgroundColor: "rgba(255, 255, 255, 0.25)",
    },
    padding: '0 12px',
    width: '100%',
    [theme.breakpoints.up('sm')]: {
      marginLeft: theme.spacing(1),
      width: 'auto',
    },
  }));
  
  const SearchIconWrapper = styled('div')(({ theme }) => ({
    padding: theme.spacing(0, 2),
    height: '100%',
    position: 'absolute',
    pointerEvents: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color:'white'
  }));
  
  const StyledInputBase = styled(InputBase)(({ theme }) => ({
    
    color: 'white',
    width: '100%',
    '& .MuiInputBase-input': {
      padding: theme.spacing(1, 1, 1, 0),
      
      paddingLeft: `calc(1em + ${theme.spacing(4)})`,
      transition: theme.transitions.create('width'),
      [theme.breakpoints.up('sm')]: {
        width: '12ch',
        '&:focus': {
          width: '25ch',
        },
      },
    },
  }));
//搜索功能
function SearchAppBar() {
    
   const [searchContent, setSearchContent] = useState("");

    function searchContentChange(e) {
        setSearchContent(e.target.value);
        // console.log(e.target.value);
    }

  return (
    <Search id="search">
      <SearchIconWrapper>
        <SearchIcon />
      </SearchIconWrapper>
      <StyledInputBase
        placeholder="风的颜色"
        inputProps={{ "aria-label": "search" }}
        onChange={(e) => searchContentChange(e)}
        value={searchContent}
      />
    </Search>
  );
}

export default SearchAppBar;