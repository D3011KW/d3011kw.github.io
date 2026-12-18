/* =============================================================
   知学刷题平台官网 · 核心功能页脚本
   配套页面：features.html（负责人：组员 A）
   功能：点击「展开说明」显示或隐藏对应卡片的详细说明
   ============================================================= */

var moreBtns = document.querySelectorAll('.more-btn');

for (var i = 0; i < moreBtns.length; i++) {
  moreBtns[i].addEventListener('click', function () {
    // 按钮的父元素就是当前功能卡片
    var card = this.parentNode;
    var detail = card.querySelector('.detail');

    // 切换 open 类：有就显示，没有就隐藏
    detail.classList.toggle('open');

    // 同时修改按钮文字
    if (detail.classList.contains('open')) {
      this.textContent = '收起说明';
    } else {
      this.textContent = '展开说明';
    }
  });
}