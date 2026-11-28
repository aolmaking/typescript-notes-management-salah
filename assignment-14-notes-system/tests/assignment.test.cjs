const test = require("node:test");
const assert = require("node:assert/strict");
const { Admin, Note, NoteBook, Storage, User } = require("../dist/index.js");

const makeUser = (id = 1) => new User(id, "Mina", "mina@example.com", "pass", "01000000000", 25);

test("User accepts only integer ages from 18 through 60", () => {
  assert.doesNotThrow(() => makeUser(1));
  assert.doesNotThrow(() => new User(2, "A", "a@x.com", "p", "010", 18));
  assert.doesNotThrow(() => new User(3, "B", "b@x.com", "p", "010", 60));
  for (const age of [17, 18.5, 60.5, 61, NaN, Infinity]) {
    assert.throws(() => new User(4, "C", "c@x.com", "p", "010", age), RangeError);
  }
});

test("age setter applies the same runtime validation", () => {
  const user = makeUser();
  user.age = 40;
  assert.equal(user.age, 40);
  assert.throws(() => { user.age = 18.5; }, RangeError);
  assert.equal(user.age, 40);
});

test("displayInfo prints user details without exposing the password", () => {
  const user = makeUser();
  const originalLog = console.log;
  let printedText = "";
  console.log = (value) => { printedText = value; };
  try { user.displayInfo(); } finally { console.log = originalLog; }
  assert.match(printedText, /Mina/);
  assert.match(printedText, /mina@example\.com/);
  assert.doesNotMatch(printedText, /pass/);
});

test("Admin inherits User and performs note operations", () => {
  const admin = new Admin(2, "Admin", "admin@example.com", "secret", "010", 30);
  const book = new NoteBook();
  const note = admin.manageNotes(book, { type: "add", tittle: "First", content: "Initial content" });
  assert.equal(admin instanceof User, true);
  assert.ok(note instanceof Note);
  const listedNotes = admin.manageNotes(book, { type: "list" });
  assert.equal(listedNotes.length, 1);
  assert.equal(admin.manageNotes(book, { type: "edit", noteId: note.id, tittle: "Edited", content: "Updated" }), true);
  assert.equal(book.getAllNotes()[0].tittle, "Edited");
  assert.equal(admin.manageNotes(book, { type: "remove", noteId: note.id }), true);
  assert.equal(admin.manageNotes(book, { type: "list" }).length, 0);
});

test("Note requires a real User author at runtime", () => {
  const user = makeUser();
  assert.throws(() => new Note(1, "Title", "Text", undefined), TypeError);
  assert.throws(() => new Note(2, "Title", "Text", null), TypeError);
  assert.throws(() => new Note(3, "Title", "Text", {}), TypeError);
  const note = new Note(4, "Title", "  Some note content  ", user);
  assert.equal(note.userId, user);
  assert.equal(note.preview(), "Some note content");
});

test("NoteBook adds, edits, removes notes and returns a copied list", () => {
  const user = makeUser();
  const book = new NoteBook();
  assert.throws(() => book.addNote("No author", "Text", undefined), TypeError);
  const note = book.addNote("First", "A longer note body", user);
  assert.equal(book.updateNote(note.id, "Changed", "New body"), true);
  assert.equal(book.getAllNotes()[0].tittle, "Changed");
  const list = book.getAllNotes();
  list.pop();
  assert.equal(book.getAllNotes().length, 1);
  assert.equal(book.removeNote(note.id), true);
  assert.equal(book.removeNote(note.id), false);
});

test("User aggregates notebooks without owning their contents", () => {
  const user = makeUser();
  const first = new NoteBook();
  const second = new NoteBook();
  first.addNote("One", "First note", user);
  user.addNotebook(first);
  user.addNotebook(second);
  assert.equal(user.getAllNotebooks().length, 2);
  assert.equal(user.removeNotebook(first.id), true);
  assert.equal(first.getAllNotes().length, 1);
});

test("Storage stores and removes values of different types", () => {
  const numbers = new Storage();
  numbers.addItem(10);
  numbers.addItem(20);
  assert.deepEqual(numbers.getAllItems(), [10, 20]);
  assert.equal(numbers.removeItem(10), true);
  assert.equal(numbers.removeItem(99), false);
  const words = new Storage();
  words.addItem("hello");
  assert.deepEqual(words.getAllItems(), ["hello"]);
});
