/* =============================================================
   知学刷题平台官网 · 使用指南页脚本
   配套页面：guide.html（负责人：组员 B）
   功能：常见问题点击展开 / 收起
   ============================================================= */

var faqItems = document.querySelectorAll('.faq-item');

for (var i = 0; i < faqItems.length; i++) {
  var btn = faqItems[i].querySelector('.faq-q');

  btn.addEventListener('click', function () {
    // 当前按钮的父元素就是这一条问答
    var item = this.parentNode;

    // 切换 open 类，控制答案显示或隐藏
    item.classList.toggle('open');

    // 修改右侧的加号 / 减号
    var sign = this.querySelector('.faq-sign');
    if (item.classList.contains('open')) {
      sign.textContent = '−';
    } else {
      sign.textContent = '+';
    }
  });
}