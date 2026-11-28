import type { NoteBook } from "./NoteBook";

export class User {
  public readonly id: number;
  public name: string;
  public email: string;
  private password: string;
  protected phone: string;
  private _age: number;
  private notebooks: NoteBook[] = [];

  constructor(
    id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number
  ) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
    this.phone = phone;
    this._age = User.checkAge(age);
  }

  private static checkAge(age: number): number {
    if (!Number.isInteger(age) || age < 18 || age > 60) {
      throw new RangeError("Age must be an integer between 18 and 60.");
    }

    return age;
  }

  public get age(): number {
    return this._age;
  }

  public set age(value: number) {
    this._age = User.checkAge(value);
  }

  public addNotebook(notebook: NoteBook): void {
    if (this.notebooks.some((item) => item.id === notebook.id)) {
      throw new Error("This notebook is already linked to the user.");
    }

    this.notebooks.push(notebook);
  }

  public removeNotebook(notebookId: number): boolean {
    const index = this.notebooks.findIndex((item) => item.id === notebookId);

    if (index === -1) {
      return false;
    }

    this.notebooks.splice(index, 1);
    return true;
  }

  public getAllNotebooks(): NoteBook[] {
    return [...this.notebooks];
  }

  public displayInfo(): void {
    console.log(
      `ID: ${this.id}\nName: ${this.name}\nEmail: ${this.email}\nPhone: ${this.phone}\nAge: ${this.age}`
    );
  }
}
