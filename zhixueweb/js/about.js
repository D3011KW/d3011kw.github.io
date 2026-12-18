/* =============================================================
   知学刷题平台官网 · 关于我们页脚本
   配套页面：about.html（负责人：组员 C）
   功能：点击「查看职责」显示或隐藏成员分工说明
   ============================================================= */

var dutyBtns = document.querySelectorAll('.duty-btn');

for (var i = 0; i < dutyBtns.length; i++) {
  dutyBtns[i].addEventListener('click', function () {
    // 按钮的父元素就是当前成员卡片
    var card = this.parentNode;
    var duty = card.querySelector('.duty');

    // 切换 open 类：有就显示，没有就隐藏
    duty.classList.toggle('open');

    // 同时修改按钮文字
    if (duty.classList.contains('open')) {
      this.textContent = '收起职责';
    } else {
      this.textContent = '查看职责';
    }
  });
}