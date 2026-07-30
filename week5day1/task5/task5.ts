// Task 5 (55 min) - Type Narrowing & Type Guards
// 606. Write processInput(value: string | number | boolean | null | undefined) using typeof, equality,
// and nullish narrowing
// 607. Write custom type guard isUser(value: unknown): value is User that validates an unknown API
// response
// 608. Use discriminated unions: Shape = { kind: 'circle'; radius: number } | { kind: 'rect'; w: number; h:
// number }. Write getArea using exhaustive switch.
// 609. Show the never type: add a new Shape variant, TypeScript catches the missing case

function processInput(
  value: string | number | boolean | null | undefined,
): void {
  if (typeof value === "string") {
    console.log("type of string");
  }
  if (typeof value === "number") {
    console.log("type of number");
  }
  if (value === true) {
    console.log("type of bool - true");
  }
  if (value === false) {
    console.log("type of bool - false");
  }
  console.log(value ?? "type of null | undefined");
}

// processInput("h");
//processInput(null);

interface User {
  id: number;
  name: string;
  email: string;
}

const userResponse = {
  id: 12,
  name: "benison",
  email: "benison@example.com",
};

function isUser(value: unknown): value is User {
  return (
    value !== null &&
    typeof value === "object" &&
    "id" in value &&
    "name" in value &&
    "email" in value &&
    typeof value.id === "number" &&
    typeof value.name === "string" &&
    typeof value.email === "string"
  );
}

interface Circle {
  kind: "circle";
  radius: number;
}

interface Square {
  kind: "square";
  a: number;
}

interface Rectangle {
  kind: "rect";
  w: number;
  h: number;
}

type Shape = Circle | Rectangle | Square;

function getArea(shape: Shape): number | never {
  switch (shape.kind) {
    case "circle":
      return Math.pow(shape.radius, 2) * Math.PI;
    case "rect":
      return shape.w * shape.h;
    case "square":
      return Math.pow(shape.a, 2);
  }
}
