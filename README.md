# DevWrite - Full-Stack Blog Platform

DevWrite is a modern, responsive, and feature-rich full-stack blogging platform. It allows users to register accounts, sign in securely, write articles, filter posts by categories, search content, read and write comments, and manage their personal dashboard. 

Developed as an internship project, this application is engineered with a clean separation of concerns, robust backend schemas, JWT authentication, and a high-performance React user interface styled with Tailwind CSS.

---

## 🚀 Features

### 🔒 User Authentication
- **Register & Login**: Modern registration and login forms with client-side verification.
- **JWT Protection**: Secured routes and operations. Session checks verify tokens on browser reloads.
- **Password Hashing**: Backend hashes credentials using `bcryptjs` before committing to database storage.

### 📝 Blog Post Management
- **Read Operations**: Explore recent articles on the home page or browse all articles on the search page.
- **Filter and Search**: Instantly query blog posts by titles, contents, or categories (Technology, Lifestyle, Travel, Business, Food, Health).
- **CRUD Operations**: Write new posts with custom cover image URLs. Authors can edit or delete their own posts.
- **Dynamic Category Badges**: Posts display category indicators and author profiles.

### 💬 Comment System
- **Discussion Board**: Post opinions directly under each blog post.
- **Identity Retention**: Comments are labeled with writer avatars, names, and relative creation times.
- **Access Control**: Users can only delete comments created by themselves.

---

## 🛠️ Tech Stack

- **Frontend**: React.js, Vite, Tailwind CSS, React Router DOM, Axios, Lucide React
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ORM
- **Authentication**: JSON Web Tokens (JWT), BcryptJS

---

## 📁 Folder Structure

```text
blog-platform-app/
├── client/                     # Frontend client React code
│   ├── src/
│   │   ├── components/         # Layout & Blog subcomponents
│   │   ├── context/            # AuthContext provider
│   │   ├── pages/              # Routing views (Home, Login, Details...)
│   │   ├── services/           # Axios instance configuration
│   │   ├── App.jsx             # Route maps
│   │   └── main.jsx            # Application entry
│   ├── tailwind.config.js      # Tailwind configurations
│   └── vite.config.js          # Vite config with local API proxy
├── server/                     # Backend API server code
│   ├── config/                 # Mongoose connection helpers
│   ├── controllers/            # Controller logic (Auth, Blogs, Comments)
│   ├── middleware/             # Route guards and global error handlers
│   ├── models/                 # Database Schemas (User, Blog, Comment)
│   ├── routes/                 # Express endpoint routes
│   └── server.js               # Entry node server
├── .env.example                # Example environment configurations
├── .gitignore                  # Git tracking exclusion filters
├── package.json                # Root package for script orchestration
└── README.md                   # Project documentation
```

---

## ⚙️ Environment Variables

Create a file named `.env` inside the `server/` directory and populate it with the following keys:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/blog-platform-app
JWT_SECRET=super_secret_jwt_token_development_only_12345
```

---

## 💻 Installation & Setup

Ensure you have **Node.js** (v16 or higher) and **MongoDB** installed and running locally on your computer.

### 1. Clone & Install Dependencies
First, navigate to the root directory and install root orchestrators:
```bash
npm install
```

Install backend server packages:
```bash
cd server
npm install
```

Install frontend client packages:
```bash
cd ../client
npm install
```

*Alternative (Single command from root):*
```bash
npm run install-all
```

### 2. Running the Application

#### Run Backend & Frontend Concurrently (Recommended)
From the project root directory, execute:
```bash
npm run dev
```
This starts both servers simultaneously:
- **Frontend** running at: [http://localhost:3000](http://localhost:3000)
- **Backend** running at: [http://localhost:5000](http://localhost:5000)

#### Run Individually
If you prefer running terminals separately:

- **Start Node Server:**
  ```bash
  cd server
  npm run dev
  ```

- **Start React App:**
  ```bash
  cd client
  npm run dev
  ```

---

## 🔗 API Endpoints

### Authentication
| Route | Method | Access | Description |
| :--- | :--- | :--- | :--- |
| `/api/auth/register` | `POST` | Public | Registers a user and returns a token |
| `/api/auth/login` | `POST` | Public | Authenticates credentials and returns token |
| `/api/auth/me` | `GET` | Private | Retrieves current logged-in user profile |

### Blog Posts
| Route | Method | Access | Description |
| :--- | :--- | :--- | :--- |
| `/api/blogs` | `GET` | Public | Fetches all blogs (supports `?search=` & `?category=`) |
| `/api/blogs/:id` | `GET` | Public | Fetches a single blog post by ID |
| `/api/blogs` | `POST` | Private | Creates a new blog post |
| `/api/blogs/:id` | `PUT` | Private | Updates blog post (Author only) |
| `/api/blogs/:id` | `DELETE` | Private | Deletes blog post and its comments (Author only) |
| `/api/blogs/user/my-blogs`| `GET` | Private | Fetches all posts written by the logged-in user |

### Comments
| Route | Method | Access | Description |
| :--- | :--- | :--- | :--- |
| `/api/blogs/:id/comments` | `GET` | Public | Fetches all comments for a blog post |
| `/api/blogs/:id/comments` | `POST` | Private | Posts a new comment to a blog post |
| `/api/blogs/:blogId/comments/:commentId` | `DELETE` | Private | Deletes a comment (Comment creator only) |

---

## 📤 GitHub Upload Instructions

Follow these commands to push the project to your GitHub repository:

1. **Initialize Git** in the project root:
   ```bash
   git init
   ```

2. **Add Files** to staging:
   ```bash
   git add .
   ```

3. **Commit Changes**:
   ```bash
   git commit -m "feat: complete blog platform application with auth, blogs, and comments"
   ```

4. **Add Remote Origin**:
   Create a new blank repository on GitHub and link it:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/blog-platform-app.git
   ```

5. **Rename Branch to main** (if default is master):
   ```bash
   git branch -M main
   ```

6. **Push Code**:
   ```bash
   git push -u origin main
   ```

---

## 🔮 Future Improvements

- Add Rich Text Editor (like Slate.js or Quill) for blogging formatting.
- Add Like/Bookmark capability for blog posts.
- Implement user profile editing (avatars, bio descriptions).
- Implement image uploads to Cloudinary instead of using external URLs.

---

## 👤 Author

**Utkarsh Chandra**  
- **GitHub**: [github.com/iutkarsh15](https://github.com/iutkarsh15)  
- **LinkedIn**: [linkedin.com/in/uttkarsh-chandra-40164132a](https://www.linkedin.com/in/uttkarsh-chandra-40164132a)
