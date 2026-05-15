function getRandomRGB() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}

const container = document.querySelector(".container");

// container.style.display = "flex";

function createGrid(grid) {
  for (let i = 0; i < grid; i++) {
    const row = document.createElement("div");
    row.classList.add("row");
    container.appendChild(row);
    for (let j = 0; j < grid; j++) {
      const square = document.createElement("div");
      square.classList.add("square");
      row.appendChild(square);
    }
  }
  const squares = document.querySelectorAll(".square");
  squares.forEach((square) => {
    square.style.opacity = "0";
    square.style.backgroundColor = "black";
    square.addEventListener("mouseover", () => {
      let currentOpacity = parseFloat(window.getComputedStyle(square).opacity);
      if (currentOpacity < 1) {
        square.style.opacity = (currentOpacity + 0.1).toString();
      }
    });
  });
}

createGrid(16);

const modify_btn = document.querySelector(".modify-btn");

modify_btn.addEventListener("click", () => {
  grid = window.prompt("Enter number of square per side: ");
  while (grid > 100) {
    grid = window.prompt("Enter number of square per side (<100): ");
  }
  if (grid && grid <= 100) {
    container.replaceChildren();
    createGrid(grid);
  }
});
