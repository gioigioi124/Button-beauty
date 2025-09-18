// const btn = document.querySelector(".btn");
// const circle = document.querySelector(".circle");
// btn.addEventListener("click", function (e) {
//   circle.style.top = (e.layerY / btn.clientHeight) * 100 + "%";
//   circle.style.left = (e.layerX / btn.clientWidth) * 100 + "%";
//   circle.style.display = "block";
//   setTimeout(StopDisplay, 450);
// });

// function StopDisplay() {
//   circle.style.display = "none";
// }

const buttons = document.querySelectorAll(".btn");
buttons.forEach((button) => {
  button.addEventListener("click", function (e) {
    {
      const buttonRect = e.target.getBoundingClientRect();
      // lấy tọa độ chuột
      const x = e.clientX;
      const y = e.clientY;
      // Tính tọa độ click so với button
      const xInside = x - buttonRect.left;
      const yInside = y - buttonRect.top;
      // tạo thêm thẻ span
      const hinhTron = document.createElement("span");
      hinhTron.classList.add("circle");
      hinhTron.style.top = yInside + "px";
      hinhTron.style.left = xInside + "px";
      this.appendChild(hinhTron);
      setTimeout(() => hinhTron.remove(), 500);
    }
  });
});
