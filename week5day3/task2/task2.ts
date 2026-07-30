// Task 2 (45 min) - Interfaces & implements
// 660. Define Serializable with toJSON(): string and fromJSON(data: string): this
// 661. Define Printable with print(): void and getDisplayName(): string
// 662. Define Validatable with validate(): ValidationResult
// 663. Implement all three on a Document class - TypeScript confirms the class satisfies all three
// 664. Show structural typing: a plain object that satisfies Serializable without explicitly implementing it.

interface Serializable {
  toJSON(): string;
  fromJSON(data: string): Serializable;
}

interface Printable {
  print(): void;
  getDisplayName(): string;
}

type ValidationResult = true | false;

interface Validatable {
  validate(): ValidationResult;
}

class DocumentClass implements Serializable, Printable, Validatable {
  data!: object;
  value: { name: string; msg: string } = {
    name: "Benison",
    msg: "Some Message",
  };
  fromJSON(data: string) {
    this.data = JSON.parse(data);
    return this;
  }
  toJSON(): string {
    return JSON.stringify(this.data);
  }
  print(): void {
    console.log(this.value);
  }
  getDisplayName(): string {
    return this.value.name;
  }
  validate(): ValidationResult {
    return Math.random() > 0.5 ? true : false;
  }
}
