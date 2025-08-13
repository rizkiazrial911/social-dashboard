# Social Media Dashboard (JSONPlaceholder)

A Single Page Application built with React + Vite that consumes the [JSONPlaceholder API](https://jsonplaceholder.typicode.com/) to display users, posts, albums, photos, and comments.  
Includes CRUD operations for posts and comments.

---

## Features
- View list of users
- View list of posts by user
- View list of albums by user
- View details of a post + its comments
- View list of photos in an album
- View details of a photo
- Create / Update / Delete posts
- Create / Update / Delete comments

---

## Tech Stack
- **React + Vite** (Fast dev & build)
- **React Router DOM** (Routing)
- **Axios** (HTTP requests)
- **Bootstrap** (UI styling)
- **JSONPlaceholder API** (Mock backend)

---

## Installation (Local)
**Requirements**:
- Node.js ≥ 20
- npm ≥ 10

**Steps**:
1. Clone the repository
   ```bash
   git clone https://github.com/rizkiazrial911/social-dashboard.git
   cd social-dashboard

---

## Unit Testing (Local)
   This project includes unit tests for key components using Jest and React Testing Library.
   
   **Run Tests**
   ```bash
   npm test
   ```

   **Run Tests**

   To generate a coverage report:
   ```bash
   npm test -- --coverage
   ```
   ![alt text](public/readme/test_coverage.png)

   Coverage reports will be generated in the coverage/ folder.

   **Example Tested Components**
   
   - `UserList` -> ensures user list renders correctly from mocked API
   - `PostForm` -> ensures form inputs and submit functionality work as expected

## Build for Production

   ```bash
   npm run build
   ```
   The build files will be in the dist/ folder.

## Demo
https://social-dashboard-one-omega.vercel.app/