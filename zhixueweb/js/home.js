/* =============================================================
   知学刷题平台官网 · 首页脚本
   配套页面：index.html（负责人：组长）
   功能：滚动到一定距离后显示「回到顶部」按钮
   ============================================================= */

var backTop = document.getElementById('backTop');

if (backTop) {
  // 监听页面滚动：向下滚动超过 300 像素时显示按钮
  window.addEventListener('scroll', function () {
    if (window.scrollY > 300) {
      backTop.classList.add('show');
    } else {
      backTop.classList.remove('show');
    }
  });

  // 点击按钮回到页面顶部
  backTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}