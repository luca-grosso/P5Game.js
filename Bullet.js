class Bullet {
  constructor(x, y) { this.x = x; this.y = y; this.spd = 10; this.alive = true; }
  update() { this.y -= this.spd; if (this.y < -12) this.alive = false; }
  draw() { image(bulletImg, this.x, this.y, 8, 20); }
}