const canvas = document.getElementById("canvas");
const colorPicker = document.getElementById("colorPicker");
const clearBtn = document.getElementById("clearBtn");

let isDrawing = false;

for (let i = 0; i < 256; i++) {
  const pixel = document.createElement("div");
  pixel.classList.add("pixel");

  pixel.addEventListener("mousedown", () => {
    isDrawing = true;
    pixel.style.backgroundColor = colorPicker.value;
  });

  pixel.addEventListener("mouseover", () => {
    if (isDrawing) {
      pixel.style.backgroundColor = colorPicker.value;
    }
  });

  canvas.appendChild(pixel);
}

document.body.addEventListener("mouseup", () => {
  isDrawing = false;
});

clearBtn.addEventListener("click", () => {
  document.querySelectorAll(".pixel").forEach(pixel => {
    pixel.style.backgroundColor = "white";
  });
});