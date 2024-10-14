import { useState, useEffect } from "react";

function myDebounce(func, delay) {
  let timer;

  // 返回一个新的函数
  return function (...args) {
    // 如果之前的定时器未到时间，清除它
    if (timer) {
      clearTimeout(timer);
    }

    // 设置新的定时器，延迟执行
    timer = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
}

export default myDebounce;
