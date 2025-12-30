const hamburgerBtn = document.getElementById("hamburgerBtn");
const mobileMenu = document.getElementById("mobileMenu");
const desktopMenu = document.getElementById("desktopMenu");

// 只複製一次桌面菜單到手機菜單
mobileMenu.innerHTML = desktopMenu.innerHTML;

// 點擊漢堡按鈕切換顯示
hamburgerBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("open");
});
