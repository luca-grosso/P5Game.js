class Asteroid {
  constructor(x, y) {
    this.x = x; this.y = y;
    this.spd = random(1.5, 3) + level * 0.25;
    this.r   = random(20, 34);
    this.rot = 0; this.rotSpd = random(-0.025, 0.025);
    this.alive = true;
  }
  update() { this.y += this.spd; this.rot += this.rotSpd; }
  draw() {
    push(); translate(this.x, this.y); rotate(this.rot);
    image(asteroidImg, 0, 0, this.r * 2, this.r * 2);
    pop();
  }
}