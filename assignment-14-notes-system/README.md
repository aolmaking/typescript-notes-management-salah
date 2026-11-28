# Assignment 14 - Simple Notes Management System

A TypeScript project for the OOP and UML requirements in Assignment 14.

## Project structure

```text
assignment-14-notes-system/
|-- docs/
|   |-- class-diagram.dot
|   |-- class-diagram.svg
|   `-- class-diagram.png
|-- src/
|   |-- models/
|   |   |-- Admin.ts
|   |   |-- Note.ts
|   |   |-- NoteBook.ts
|   |   `-- User.ts
|   |-- storage/Storage.ts
|   |-- index.ts
|   `-- main.ts
|-- tests/assignment.test.cjs
|-- type-tests/manageNotes.typecheck.ts
|-- package-lock.json
|-- package.json
|-- tsconfig.json
`-- tsconfig.typecheck.json
```

## Requirements

Use Node.js 22 or newer.

```bash
npm install
npm start
npm test
```

`npm start` builds the TypeScript files and runs the example in `src/main.ts`.
`npm test` builds the project, checks the action-specific return types, and runs the automated tests.

## Assignment coverage

- `User` has the requested properties and access modifiers. Its age must be an integer from 18 through 60, including both limits. The constructor and setter use the same validation.
- `Admin` extends `User`. Its overloaded `manageNotes` method lists, adds, edits, and removes notes with a specific return type for each action.
- `Note` stores `tittle`, `content`, and `userId`. The `userId` property keeps a reference to the authoring `User`, and the author is checked at runtime. The spelling `tittle` follows the assignment sheet.
- `NoteBook` creates notes and keeps them in its private collection, representing the Composition relationship in the implementation.
- A `User` can reference multiple notebooks. Removing a notebook reference from a user does not delete the notebook, representing Aggregation.
- `Storage<T>` stores values of a selected type and provides add, remove, and list operations.
- The UML diagram shows inheritance, aggregation, composition, and association with multiplicities at the relationship ends.

The `Note` constructor remains public. TypeScript does not provide a direct friend-class mechanism that would let only `NoteBook` call a constructor in another class, so the project expresses Composition through notebook-side creation and private ownership of the note collection.
