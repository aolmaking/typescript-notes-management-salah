import { Note } from "./Note";
import { NoteBook } from "./NoteBook";
import { User } from "./User";

type NoteAction =
  | { type: "list" }
  | { type: "add"; tittle: string; content: string }
  | { type: "edit"; noteId: number; tittle: string; content: string }
  | { type: "remove"; noteId: number };

export class Admin extends User {
  public manageNotes(noteBook: NoteBook, action: { type: "list" }): Note[];
  public manageNotes(
    noteBook: NoteBook,
    action: { type: "add"; tittle: string; content: string }
  ): Note;
  public manageNotes(
    noteBook: NoteBook,
    action: { type: "edit"; noteId: number; tittle: string; content: string }
  ): boolean;
  public manageNotes(
    noteBook: NoteBook,
    action: { type: "remove"; noteId: number }
  ): boolean;
  public manageNotes(noteBook: NoteBook, action: NoteAction): Note[] | Note | boolean {
    switch (action.type) {
      case "list": {
        return noteBook.getAllNotes();
      }
      case "add": {
        return noteBook.addNote(action.tittle, action.content, this);
      }
      case "edit": {
        return noteBook.updateNote(action.noteId, action.tittle, action.content);
      }
      case "remove": {
        return noteBook.removeNote(action.noteId);
      }
      default: {
        throw new Error("Unknown note action.");
      }
    }
  }
}
