let rows = 40;
let cols = 40;
let space = 45;                 // pixel spacing

let grid = new Array(rows * cols);

let defaultSize = 20;           // default text size when far from the mouse
let hoverSize = 30;             // maximum extra size added near the mouse
let hover = 200;                // distance (in pixels) the mouse affects text

function setup() {
  createCanvas(windowWidth, windowHeight);
  fill('#08C7FF');
  textAlign(CENTER, CENTER);

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      let index = x + y * cols;
      grid[index] = int(random(0, 10)); // random digit 0–9
    }
  }
}

function draw() {
  background(0);

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {

      let index = x + y * cols;

      let px = x * space + space / 2;
      let py = y * space + space / 2;

      let d = dist(mouseX, mouseY, px, py);

      let t = map(d, 0, hover, 1, 0);
      t = constrain(t, 0, 1);
      // t = t * t; // optional exponential falloff

      let size = defaultSize + hoverSize * t;

      
      textSize(size);
      text(grid[index], px, py);
    }
  }
}
