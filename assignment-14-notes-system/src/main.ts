import { Admin } from "./models/Admin";
import { NoteBook } from "./models/NoteBook";
import { Storage } from "./storage/Storage";

const admin = new Admin(1, "Mina", "mina@example.com", "pass123", "01000000000", 25);
const noteBook = new NoteBook();

admin.addNotebook(noteBook);

const note = admin.manageNotes(noteBook, {
  type: "add",
  tittle: "Welcome",
  content: "This is the notes management system."
});

const notes = admin.manageNotes(noteBook, { type: "list" });
const notesStorage = new Storage<string>();
notesStorage.addItem(note.preview());

console.log("Notes Management System");
console.log(`Admin: ${admin.name}`);
console.log(`Notebook ID: ${noteBook.id}`);
console.log(`Notes in notebook: ${notes.length}`);
console.log(`Note: ${note.tittle}`);
console.log(`Preview: ${notesStorage.getAllItems()[0]}`);
