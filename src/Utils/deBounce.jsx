import { useState, useEffect } from "react";

/**
 * 
 * @param {Function} func 需要防抖的函数
 * @param {Number} delay 延迟时间
 * @returns {Function } 返回一个新的函数
 */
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
