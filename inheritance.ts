class Person {
  name: string;

  constructor(name: string) {
    this.name = name;
  }

  greet() {
    console.log(`Hello, I am ${this.name}`);
  }
}

class Student extends Person {
  grade: number;

  constructor(name: string, grade: number) {
    super(name); // parent constructor call and must be done before using child class constructor
    this.grade = grade;
  }

  study() {
    console.log(`${this.name} is studying`);
  }
}

const s1 = new Student("Abir", 10);

s1.greet(); // inherited method
s1.study(); // own method