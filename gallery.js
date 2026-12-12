"use strict";

// 鼠标移入或键盘聚焦时，显示当前缩略图及其说明。
function upDate(previewPic) {
  const image = document.getElementById("image");
  image.textContent = previewPic.alt;
  image.style.backgroundImage = `url("${previewPic.src}")`;
}

// 鼠标移出或键盘焦点离开时，恢复初始提示和纯色背景。
function unDo() {
  const image = document.getElementById("image");
  image.style.backgroundImage = "url('')";
  image.textContent = "Hover over an image below to display here.";
}
