/* =============================================================
   知学刷题平台官网 · 公共脚本
   所有页面共用：js/common.js
   ============================================================= */

// 1. 移动端菜单：点击按钮显示或隐藏导航
var menuBtn = document.getElementById('menuBtn');
var mainNav = document.getElementById('mainNav');

if (menuBtn && mainNav) {
  menuBtn.addEventListener('click', function () {
    mainNav.classList.toggle('show');

    if (mainNav.classList.contains('show')) {
      menuBtn.textContent = '关闭';
    } else {
      menuBtn.textContent = '菜单';
    }
  });
}

// 2. 页脚年份
var yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}