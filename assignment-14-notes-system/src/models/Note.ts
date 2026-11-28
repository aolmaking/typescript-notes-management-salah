import { User } from "./User";

export class Note {
  public readonly id: number;
  public tittle: string;
  public content: string;
  public readonly userId: User;

  constructor(id: number, tittle: string, content: string, userId: User) {
    if (!(userId instanceof User)) {
      throw new TypeError("A note must have a valid User as its author.");
    }

    if (typeof tittle !== "string" || typeof content !== "string") {
      throw new TypeError("Note tittle and content must be strings.");
    }

    this.id = id;
    this.tittle = tittle;
    this.content = content;
    this.userId = userId;
  }

  public preview(maxLength: number = 50): string {
    if (!Number.isInteger(maxLength) || maxLength < 1) {
      throw new RangeError("Preview length must be a positive integer.");
    }

    const noteContent = this.content.trim();

    if (noteContent.length <= maxLength) {
      return noteContent;
    }

    if (maxLength <= 3) {
      return noteContent.slice(0, maxLength);
    }

    return `${noteContent.slice(0, maxLength - 3)}...`;
  }
}
