// Task 3 (45 min) - Abstract Classes
// 665. Define abstract Shape with abstract area(): number and abstract perimeter(): number, plus a
// concrete describe() method
// 666. Show that abstract classes cannot be instantiated - TypeScript catches this at compile time
// 667. Implement with Circle, Rectangle, Triangle
// 668. Add a static factory: Shape.create(type: 'circle' | 'rect' | 'triangle', ...args) returning the correct
// subclass

abstract class Shape {
  abstract area(): number;
  abstract perimeter(): number;
  describe() {
    console.log(`This is a ${this}`);
  }
  static create(type: "circle" | "rect" | "triangle", ...args: number[]) {
    switch (type) {
      case "circle":
        return new Circle(...(args as [number]));
      case "rect":
        return new Rectangle(...(args as [number, number]));
      case "triangle":
        return new Triangle(...(args as [number, number]));
    }
  }
}

// const shape = new Shape(); => Error

class Circle extends Shape {
  private radius: number;
  constructor(radius: number) {
    super();
    this.radius = radius;
  }

  area(): number {
    return Math.PI * Math.pow(this.radius, 2);
  }

  perimeter(): number {
    return 2 * Math.PI * this.radius;
  }
}

class Rectangle extends Shape {
  private l: number;
  private b: number;
  constructor(l: number, b: number) {
    super();
    this.l = l;
    this.b = b;
  }

  area(): number {
    return this.l * this.b;
  }

  perimeter(): number {
    return 2 * (this.l + this.b);
  }
}

class Triangle extends Shape {
  private b: number;
  private h: number;
  constructor(b: number, h: number) {
    super();
    this.b = b;
    this.h = h;
  }

  area(): number {
    return (this.b * this.h) / 2;
  }

  perimeter(): number {
    return (
      this.b * (2 * Math.sqrt(this.h * this.h + ((this.b / 2) * this.b) / 2))
    );
  }
}

const circle = Shape.create("circle", 12);
console.log(circle instanceof Circle);
