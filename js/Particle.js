class Particle {
  constructor(x, y, color, speed) {
    this.x = x;
    this.y = y;
    this.dy = (1 + Math.random() * 3) * speed / 5;
    this.dx = (-1 + Math.random() * 2) * speed / 5;
    this.color = `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${Math.random()})`;
    this.size = 2 + Math.floor(Math.random() * 2);
    this.toDelete = false;
  }

  draw(ctx) {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, 2 * Math.PI);
    ctx.fillStyle = this.color;
    ctx.fill();
  }

  update(width, height) {
    this.y += this.dy;
    this.x += this.dx;
    if (this.y > height || this.x < 0 || this.x > width) {
      this.toDelete = true;
    }
  }
}
