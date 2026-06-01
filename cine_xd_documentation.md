# Cine-XD Architecture & Functionality Overview

Cine-XD is a full-stack web application built using the **MERN** stack (MongoDB, Express.js, React, Node.js). It serves as a movie discovery and review platform where users can browse films, leave ratings, and manage their profiles, while administrators can moderate the platform.

Here is a detailed breakdown of how the entire system works from back to front.

---

## 1. Technology Stack
- **Database**: MongoDB (managed via Mongoose ODM)
- **Backend**: Node.js with Express.js
- **Frontend**: React.js (built with Vite)
- **Styling**: Vanilla CSS with modern aesthetics (glassmorphism, neon accents)
- **Authentication**: JSON Web Tokens (JWT) and bcrypt for password hashing

---

## 2. Backend Architecture (Server)

The backend acts as an API that the React frontend communicates with. It is structured using the MVC (Model-View-Controller) pattern.

### A. Database Models
The data is structured into three primary collections in MongoDB:
1. **User Model**: Stores user details (`name`, `email`, hashed `password`), their `role` (`'user'` or `'admin'`), and an array of `favorites`. It includes middleware to automatically hash passwords before saving them to the database.
2. **Movie Model**: Stores film metadata (`title`, `description`, `genre`, `releaseYear`, `director`, `cast`, `poster`). It also keeps track of the `averageRating` and `totalReviews` which are updated automatically when reviews are added.
3. **Review Model**: Links a user to a movie. It stores the `rating` (1-5 stars) and the `reviewText`.

### B. API Routes & Controllers
The Express server exposes several endpoints, divided into three main categories:

- **Auth & User Routes (`/api/auth`)**
  - `POST /register`: Creates a new user and returns a JWT.
  - `POST /login`: Verifies credentials and returns a JWT.
  - `GET /profile`: Fetches the logged-in user's details.
  - *Admin Only*: `GET /users` (lists all users) and `DELETE /users/:id` (removes a user and their reviews).

- **Movie Routes (`/api/movies`)**
  - `GET /`: Retrieves all movies. Supports a `?search=` query parameter to filter movies by title dynamically.
  - `GET /:id`: Retrieves a specific movie's details.

- **Review Routes (`/api/reviews`)**
  - `POST /`: Creates a new review. Triggers logic to recalculate the movie's average rating.
  - `GET /movie/:movieId`: Fetches all reviews for a specific movie.
  - `GET /user`: Fetches all reviews written by the currently logged-in user.
  - `PUT /:id` & `DELETE /:id`: Allows a user to edit or delete their own review.
  - *Admin Only*: `GET /all` (fetches all reviews globally) and admins can use `DELETE /:id` on any user's review.

### C. Security & Middleware
- **`protect`**: This middleware intercepts incoming requests, looks for a `Bearer` token in the headers, verifies it using `jsonwebtoken`, and attaches the user object to the request. If the token is invalid or missing, the request is blocked.
- **`admin`**: This middleware runs after `protect` and checks if `req.user.role === 'admin'`. If not, it blocks access to admin-only routes.

---

## 3. Frontend Architecture (Client)

The frontend is a single-page React application that consumes the backend API.

### A. State Management & Context
- **AuthContext**: A global React Context that wraps the entire app. It checks `localStorage` for a saved user token when the app loads. It provides `user`, `login()`, and `logout()` functions to any component that needs them, ensuring UI elements update instantly when a user signs in or out.

### B. Core Pages & Functionality

1. **Landing Page (`/`)**
   - The entry point of the app, featuring a highly stylized aesthetic to draw users in.

2. **Movies Page (`/movies`)**
   - **Functionality**: Fetches and displays a grid of `MovieCard` components.
   - **Search Feature**: The Navbar contains a search input that only appears when the user is on this page. Typing in the search bar updates the state, which filters the movies displayed in real-time.
   - **Carousel**: Features the `NoireCarousel` component, which auto-advances through featured movies and allows users to click "See More" for quick details.

3. **Movie Details Page (`/movies/:id`)**
   - **Functionality**: Fetches specific data for one movie and all associated reviews.
   - **Interactivity**: Users can read the synopsis and see cast details. If logged in, a form appears allowing them to submit a star rating and text review. They can also edit or delete their existing reviews directly from this page.

4. **Authentication Pages (`/login` & `/register`)**
   - Standard forms that send POST requests to the backend. On success, they save the returned JWT to `localStorage` and update the `AuthContext`.

5. **Profile Page (`/profile`)**
   - A protected route that displays the user's personal information and a list of all reviews they have written across the platform.

6. **Admin Dashboard (`/admin`)**
   - **Access**: Strictly protected; redirects non-admins back to the home page.
   - **Users Tab**: Lists all registered users and allows the admin to permanently delete accounts (which cascades to delete their reviews).
   - **Reviews Tab**: A global feed of all reviews written on the platform, allowing the admin to moderate and delete inappropriate content.

### C. Key UI Components
- **Navbar**: Dynamic navigation. It shows a Login button for guests, and Profile/Logout buttons for authenticated users. If the user is an admin, a special **🛡 Admin** link appears.
- **Toast Notifications**: Uses `react-toastify` to provide non-intrusive popups (e.g., "Review added successfully", "Invalid credentials") styled to match the dark neon theme.

---

## 4. The Data Flow Lifecycle

Here is an example of how the front and back ends communicate when a user leaves a review:

1. **User Action**: The user clicks "Submit Review" on the Movie Details page.
2. **Frontend Request**: The React app uses Axios to send a `POST` request to `/api/reviews`. It attaches the JWT to the `Authorization` header.
3. **Backend Middleware**: The Express server routes the request through the `protect` middleware. The JWT is decoded, the user is authenticated, and their ID is attached to the request.
4. **Controller Logic**: The `createReview` controller takes over. It verifies the user hasn't already reviewed this movie, saves the new review to MongoDB, and then queries all reviews for that movie to calculate the new `averageRating`.
5. **Response**: The server responds with `201 Created` and the updated movie data.
6. **Frontend Update**: React receives the success response, shows a green Toast notification, and updates the state. The new review instantly appears on the screen without reloading the page.
