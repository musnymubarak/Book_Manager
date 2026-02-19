# 📚 Book Manager — Full-Stack CRUD Application

A full-stack web application for managing a book collection, built with **ASP.NET Core Web API** (backend) and **Angular** (frontend) with **Tailwind CSS** styling.

---

## 🗂️ Project Structure

```
ASP/
├── BookApp/               # ASP.NET Core Web API (backend)
│   ├── Controllers/
│   │   └── BookController.cs
│   ├── Models/
│   │   └── Book.cs
│   ├── Program.cs
│   └── BookApp.csproj
│
└── frontend/              # Angular standalone application (frontend)
    └── src/
        └── app/
            ├── books/
            │   ├── books.ts          # Books component (CRUD logic + inline toast)
            │   ├── books.html        # Template (form + book cards + dialogs)
            │   └── books.css
            ├── services/
            │   └── book.service.ts   # HTTP service (GET, POST, PUT, DELETE)
            ├── shared/
            │   ├── toast/
            │   │   ├── toast.component.ts
            │   │   └── toast.service.ts
            │   └── confirm/
            │       └── confirm-dialog.component.ts
            ├── app.ts
            ├── app.html
            ├── app.routes.ts
            └── app.config.ts
```

---

## 🔧 Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Backend   | ASP.NET Core Web API (.NET 8)     |
| Storage   | In-memory `List<Book>` (no DB)    |
| Frontend  | Angular 19 (standalone components)|
| Styling   | Tailwind CSS                      |
| HTTP      | Angular `HttpClient`              |

---

## 🚀 Getting Started

### Prerequisites

- [.NET 8 SDK](https://dotnet.microsoft.com/download)
- [Node.js 18+](https://nodejs.org/) and npm
- [Angular CLI](https://angular.io/cli): `npm install -g @angular/cli`

---

### ▶️ Run the Backend

```bash
cd ASP/BookApp
dotnet run
```

API will be available at: **http://localhost:5045**  
Swagger UI: **http://localhost:5045/swagger**

---

### ▶️ Run the Frontend

```bash
cd ASP/frontend
ng serve
```

App will be available at: **http://localhost:4200**

---

## 📡 API Endpoints

| Method   | Endpoint             | Description              |
|----------|----------------------|--------------------------|
| `GET`    | `/api/Book`          | Get all books            |
| `POST`   | `/api/Book`          | Create a new book        |
| `PUT`    | `/api/Book/{id}`     | Update a book by ID      |
| `DELETE` | `/api/Book/{id}`     | Delete a book by ID      |

### Book Model

```json
{
  "id": 1,
  "title": "Clean Code",
  "author": "Robert C. Martin",
  "isbn": "123456",
  "publicationDate": "2008-01-01T00:00:00"
}
```

---

## ✨ Features

### CRUD Operations
- **Create** — Add a new book via the form at the top of the page
- **Read** — Books are displayed as cards fetched from the API on load
- **Update** — Click **Edit** to pre-fill the form; confirm before saving
- **Delete** — Click **Delete** on any card; confirm before removing

### UX Enhancements
- ✅ **Success toast notifications** appear after Add, Update, and Delete
- ✅ **Confirmation dialogs** before Update and Delete (to prevent accidental changes)
- ✅ **Instant UI updates** — local array is updated immediately after each mutation (no re-fetch needed)
- ✅ **Auto-dismiss toast** — disappears after 5 seconds with a progress bar
- ✅ **Responsive layout** — mobile-friendly stacking design
- ✅ **Edit/Cancel mode** — form switches between Add and Edit mode with visual indicator

---

## 🏗️ Architecture Notes

### Backend
- Uses a **static in-memory `List<Book>`** — data resets on server restart
- Auto-increments `Id` using a `_nextId` counter
- **CORS** configured to allow requests from `http://localhost:4200`

### Frontend
- Uses **Angular standalone components** (no NgModules)
- `BookService` handles all HTTP calls
- `Books` component owns all CRUD logic and UI state
- Toast notification is **inline** inside the `Books` component — no cross-component subscription needed, ensuring SSR compatibility
- `ConfirmDialogComponent` is a reusable standalone modal with `confirmed`/`cancelled` output events

---

## ⚠️ Known Limitations

- Data is **not persisted** — the in-memory list resets when the .NET server restarts
- No authentication or authorization
- No pagination (suitable for small collections)

---

## 🛠️ Development Notes

- **Clear Angular cache** if you see Vite pre-bundle errors:
  ```bash
  Remove-Item -Recurse -Force .angular/cache
  ng serve
  ```
- The app uses Angular **Server-Side Rendering (SSR)** with `provideClientHydration()` — HTTP responses made during SSR are cached via `HttpTransferCache`. For this reason, UI updates after mutations use **local array manipulation** instead of re-fetching from the API.
