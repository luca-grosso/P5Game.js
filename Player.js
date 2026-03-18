class Player {
  constructor(x, y) { this.x = x; this.y = y; this.spd = 4.5; }
  update() {
    if (keyIsDown(LEFT_ARROW))  this.x = max(26, this.x - this.spd);
    if (keyIsDown(RIGHT_ARROW)) this.x = min(width - 26, this.x + this.spd);
  }
  draw() { image(shipImg, this.x, this.y, 48, 56); }
}