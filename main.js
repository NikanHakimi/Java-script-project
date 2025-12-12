const bg_btn = document.querySelector(".header");
function bg_change() {
  bg_btn.classList.toggle("newBackground_class");
}

const fontColor_btn = document.querySelector(".header");
function fontColor_change() {
  fontColor_btn.classList.toggle("newFontColor_class");
}

const Text_btn = document.querySelector(".header");
function text_change() {
  Text_btn.classList.toggle("newText_class");
  bg_btn.innerText = "you changed the text by clicking this button";
}

const Wallpaper_btn = document.querySelector("body");
function Wallpaper_change() {
  Wallpaper_btn.classList.toggle("newWallpaper_class");
}
