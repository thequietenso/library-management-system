# PLP Library Client – Week 3

Patron-facing catalog browsing and search experience.

## Features (Core)

- Responsive book grid (`BookGrid` + `BookCard`)
- Book detail page (`/books/:id`)
- Genre filter
- Debounced live search (title / author)
- Loading, error, and empty states

## Setup

```bash
cd client
npm install
npm run dev
```

App runs at **http://localhost:5173**

Make sure the NestJS API is running on `http://localhost:3000` (or update `.env`).

## Environment

```env
VITE_API_URL=http://localhost:3000
```

## Project Structure

```
client/src/
├── main.jsx          # BrowserRouter wraps App
├── App.jsx           # Routes: / and /books/:id
├── pages/
│   ├── HomePage.jsx  # Shared filter state + SearchBar + GenreFilter + BookGrid
│   └── BookDetail.jsx
└── components/
    ├── SearchBar.jsx # Debounced (setTimeout + cleanup)
    ├── GenreFilter.jsx
    ├── BookGrid.jsx  # Fetches with genreId/search, handles states
    └── BookCard.jsx  # key={book.id}
```

**Power Learn Project** · #1MillionDevs4Africa
