// Project Title
// Your Name
// Date
//
// Extra for Experts:
// - describe what you did to take this project "above and beyond"

let rectwdth = 10;
let xTime = 5;
let timeSpeed = 0.01;





async function setup() {
  createCanvas(windowWidth, windowHeight);
  //noLoop(); //TEMPORTARY
  // keep until panning feature
  // no loops causes loop()

}

function keyPressed() {
  if (keyCode === 37) {
    print("a");
    rectwdth = max(1, rectwdth - 1);
  }
  if (keyCode === 39) {
    rectwdth += 1;
  }
   if (key === ' '){
     rectwdth = 10;
   }

  background(220);
  generateTerrain();
}


function draw() {
  background(220);
  generateTerrain();

}


function generateTerrain() {
 fill(0);

  let totalHeight = 0;
  let count = 0;

  let highestHeight = 0;
  let peakX = 0;
  let peakY = 0;

  let currentTime = xTime;

  for (let x = 0; x < width; x += rectwdth) {

    let h = noise(currentTime) * height;

    currentTime += 0.01;

    rect(x, height, rectwdth, -h);

    // Calculate average
    totalHeight += h;
    count++;

    // Find highest peak
    if (h > highestHeight) {
      highestHeight = h;
      peakX = x + rectwdth / 2;
      peakY = height - h;
    }
  }

  // Calculate average height
  let averageHeight = totalHeight / count;

  // Draw average height line
  stroke(255, 0, 0);
  strokeWeight(3);
  line(0, height - averageHeight, width, height - averageHeight);

  // Draw flag
  drawFlag(peakX, peakY);

  // Move terrain slightly each frame
  xTime += 0.01;
}

function drawFlag(x,y){
  stroke(0);
  strokeWeight(3);

  // Flag pole
  line(x, y, x, y - 60);

  // Flag
  fill(255, 0, 0);
  noStroke();
  triangle(x, y - 60, x + 35, y - 45, x, y - 30);
}