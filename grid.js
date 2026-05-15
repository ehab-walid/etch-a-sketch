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
    square.addEventListener("mouseenter", () => {
      square.classList.add("hovered");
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
