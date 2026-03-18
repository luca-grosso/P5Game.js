// Explosion.js
// Usa gifler per decodificare e animare la GIF frame per frame sul canvas p5.js.
// Cambia EXPLOSION_GIF con il path reale della tua GIF.

const EXPLOSION_GIF = "img/asteroid_explosion.gif"; // <-- modifica con il tuo path

class Explosion {
  constructor(x, y, r) {
    this.x     = x;
    this.y     = y;
    this.size  = r * 3;
    this.alive = true;
    this.timer    = 0;
    this.duration = 60; 
    this._animator = null;

    this._canvas = document.createElement("canvas");
    this._canvas.width  = 100;
    this._canvas.height = 100;

    gifler(EXPLOSION_GIF).get(animator => {
      this._animator = animator;
      animator.animateInCanvas(this._canvas);
    });
  }

  update() {
    this.timer++;
    if (this.timer >= this.duration) this.alive = false;
  }

  draw() {
    if (!this.alive || !this._animator) return;
    
    drawingContext.drawImage(
      this._canvas, //canvas nascosto che serve a gifler per disegnare i frame della gif
      this.x - this.size / 2,
      this.y - this.size / 2,
      this.size,
      this.size
    );
  }
}