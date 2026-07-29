"use strict";
// Task 3 (45 min) - Abstract Classes
// 665. Define abstract Shape with abstract area(): number and abstract perimeter(): number, plus a
// concrete describe() method
// 666. Show that abstract classes cannot be instantiated - TypeScript catches this at compile time
// 667. Implement with Circle, Rectangle, Triangle
// 668. Add a static factory: Shape.create(type: 'circle' | 'rect' | 'triangle', ...args) returning the correct
// subclass
class Shape {
    describe() {
        console.log(`This is a ${this}`);
    }
    static create(type, ...args) {
        switch (type) {
            case "circle":
                return new Circle(...args);
            case "rect":
                return new Rectangle(...args);
            case "triangle":
                return new Triangle(...args);
        }
    }
}
// const shape = new Shape(); => Error
class Circle extends Shape {
    radius;
    constructor(radius) {
        super();
        this.radius = radius;
    }
    area() {
        return Math.PI * Math.pow(this.radius, 2);
    }
    perimeter() {
        return 2 * Math.PI * this.radius;
    }
}
class Rectangle extends Shape {
    l;
    b;
    constructor(l, b) {
        super();
        this.l = l;
        this.b = b;
    }
    area() {
        return this.l * this.b;
    }
    perimeter() {
        return 2 * (this.l + this.b);
    }
}
class Triangle extends Shape {
    b;
    h;
    constructor(b, h) {
        super();
        this.b = b;
        this.h = h;
    }
    area() {
        return (this.b * this.h) / 2;
    }
    perimeter() {
        return (this.b * (2 * Math.sqrt(this.h * this.h + ((this.b / 2) * this.b) / 2)));
    }
}
const circle = Shape.create("circle", 12);
console.log(circle instanceof Circle);
