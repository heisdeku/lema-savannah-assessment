# User and IPost Management Frontend

A FullStack application built with React (Typescript) for managing users and their posts. The application includes the State management with React Query, Styling with Tailwind CSS & Shadcn.

## 🚀 Features

- **User Management**

  - View list of users in a table format
  - Paginated user list based on total count
  - Display user details including name, email, and address

- **IPost Management**
  - View posts for each user
  - Create & Delete posts functionality

## 🛠 Technology Stack

- **State Management**:

  - React Query for global & server state

- **Styling**:
  - TailwindCSS for styling
  - Radix UI components
  - Lucide React for icons
- **Build Tool**: Vite
- **Backend**: Express.js

## 📦 Prerequisites

Before running this project, make sure you have:

- Node.js (v14 or higher)
- npm or yarn package manager
- A database (e.g., MongoDB, PostgreSQL) set up and running

## 🚀 Getting Started

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd project-directory
   ```

2. **Set up the database**

   - Open your database viewer (e.g., MongoDB Compass, pgAdmin).
   - Create a new database for the application.
   - Import the initial data if necessary (check the `backend` folder for any seed scripts).

3. **Install dependencies for the backend**

   ```bash
   cd backend
   npm install
   ```

4. **Start the backend server**

   ```bash
   npm run dev
   ```

   The backend server will start running at `http://localhost:3001` (or the port specified in your backend configuration).

5. **Install dependencies for the frontend**

   ```bash
   cd ../frontend
   npm install
   ```

6. **Start the frontend development server**

   ```bash
   npm run dev
   ```

   The application will start running at `http://localhost:3000`.

## 🏗 Available Scripts

- **Backend**:

  - `npm run dev` - Start the backend development server

- **Frontend**:
  - `npm run dev` - Start the frontend development server
  - `npm run build` - Build the application for production
  - `npm run lint` - Run ESLint for code quality
  - `npm run preview` - Preview the production build locally

## 📱 Application Structure

The application consists of two main pages:

1. **Users Page** (`/`)

   - Displays a table of users with their details
   - Includes pagination for better performance
   - Each user row is clickable and navigates to their posts

2. **Posts Page** (`/users/:userId/posts`)
   - Shows all posts for a selected user
   - Displays user information at the top
   - Grid layout of post cards
   - Ability to delete posts
