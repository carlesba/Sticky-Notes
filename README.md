# Sticky Notes app

## Setup
Please install Bun first. Check the [instructions](https://bun.com/docs/installation).

Then, to install dependencies:

```bash
bun install
```

To start a development server:

```bash
bun dev
```

To run for production:

```bash
bun start
```

## Features

- **Create** — double-click anywhere on the board to add a note.
- **Edit** — click a note and start typing.
- **Move** — drag a note to reposition it.
- **Resize** — drag the bottom-right corner of a note.
- **Delete** — drag a note onto the trash area at the bottom.
- **Color** — pick a color from the toolbar before creating a note.
- **Persistence** — notes are saved to `localStorage` and survive page reloads.

## Project Structure

```
src/
  notes/          # Note CRUD: store, views, board, color picker, trash
  dnd/            # Generic drag-and-drop primitives (independent of notes)
  Geometry.ts     # Point & Size types
  Id.ts           # ID generation utility
  App.tsx         # Root component – wires store, layout & persistence
```

`NotesStore` owns all note state and business logic outside the React tree. It uses a pub/sub pattern so any subscriber (React hooks, localStorage sync, etc.) can react to changes with minimal coupling.

The drag-and-drop system in `dnd/` is fully generic and knows nothing about notes — composition keeps the two concerns separate.
