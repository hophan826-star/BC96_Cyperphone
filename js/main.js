const toggleBtn = document.getElementById("toggleSetting");
const settingWrapper = document.querySelector(".toggle");

toggleBtn.addEventListener("click", () => {
  settingWrapper.classList.toggle("active");
  // có thể dùng toggle để thêm hoặc xóa class active, nếu có class active thì sẽ xóa đi, nếu không có class active thì sẽ thêm vào
});


const modeToggle = document.getElementById("modeToggle");
modeToggle.addEventListener("change", () => {
  document.body.classList.toggle("dark")
})
document.querySelectorAll(".item").forEach((item) => {
  item.style.animationPlayState = "running";
})
