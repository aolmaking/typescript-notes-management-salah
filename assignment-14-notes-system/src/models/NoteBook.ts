import { Note } from "./Note";
import { User } from "./User";

export class NoteBook {
  private static nextNotebookId = 1;
  private static nextNoteId = 1;
  public readonly id: number;
  private notes: Note[] = [];

  constructor() {
    this.id = NoteBook.nextNotebookId++;
  }

  public addNote(tittle: string, content: string, author: User): Note {
    if (!(author instanceof User)) {
      throw new TypeError("A note must have a valid author.");
    }

    const note = new Note(NoteBook.nextNoteId++, tittle, content, author);
    this.notes.push(note);
    return note;
  }

  public updateNote(noteId: number, tittle: string, content: string): boolean {
    const note = this.notes.find((item) => item.id === noteId);

    if (!note) {
      return false;
    }

    if (typeof tittle !== "string" || typeof content !== "string") {
      throw new TypeError("Note tittle and content must be strings.");
    }

    note.tittle = tittle;
    note.content = content;
    return true;
  }

  public removeNote(noteId: number): boolean {
    const index = this.notes.findIndex((item) => item.id === noteId);

    if (index === -1) {
      return false;
    }

    this.notes.splice(index, 1);
    return true;
  }

  public getAllNotes(): Note[] {
    return [...this.notes];
  }
}
