import { Admin } from "../src/models/Admin";
import { NoteBook } from "../src/models/NoteBook";
import { Note } from "../src/models/Note";

const admin = new Admin(1, "Mina", "mina@example.com", "pass", "010", 25);
const noteBook = new NoteBook();

const listedNotes = admin.manageNotes(noteBook, { type: "list" });
const listedCount: number = listedNotes.length;

const addedNote = admin.manageNotes(noteBook, {
  type: "add",
  tittle: "Title",
  content: "Content"
});
const preview: string = addedNote.preview();

const edited: boolean = admin.manageNotes(noteBook, {
  type: "edit",
  noteId: addedNote.id,
  tittle: "Updated",
  content: "Updated content"
});

const removed: boolean = admin.manageNotes(noteBook, {
  type: "remove",
  noteId: addedNote.id
});

const noteCheck: Note = addedNote;
void listedCount;
void preview;
void edited;
void removed;
void noteCheck;
