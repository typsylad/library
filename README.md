<p align="center">
  <img src="https://img.shields.io/badge/version-1.0.0-maroon?style=for-the-badge&labelColor=6B1D3A&color=C9A13B" alt="Version">
  <img src="https://img.shields.io/badge/Bootstrap-5.3-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white" alt="Bootstrap">
  <img src="https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/license-MIT-blue?style=for-the-badge" alt="License">
</p>

<div align="center">
  <h1>📚 VFU Library</h1>
  <h3>Victoria Falls University — Livingstone, Zambia</h3>
  <p><em>Award-winning university library management system</em></p>
</div>

<p align="center">
  <b>Vanilla HTML</b> ·
  <b>Bootstrap 5.3</b> ·
  <b>Node.js & Express</b> ·
  <b>JSON Database</b>
</p>

---

## ✨ Features

- **📖 Book Catalogue** — Browse 15 books across 8 categories with real-time search and filter
- **👤 User Accounts** — Sign up and log in with credentials stored in a text-based database
- **📕 Rental System** — Rent available books for 7–30 days; track active rentals with due dates
- **🔗 Shared Components** — Navbar and footer loaded dynamically from a single source
- **🎨 Premium Styling** — Maroon & gold university color palette, Playfair Display typography
- **🔒 Login Protection** — Rental page is gated behind authentication

## 🏗️ Project Structure

```
📁 vfu-library/
├── 📄 server.js                 # Express API + static file server
├── 📄 package.json              # Dependencies and start script
├── 📄 README.md                 # Documentation
├── 📁 data/
│   ├── 📄 books.json            # 15 books (text-based database)
│   ├── 📄 users.json            # Registered users
│   └── 📄 rentals.json          # Active rental records
├── 📁 components/
│   ├── 📄 navbar.html           # Shared navigation bar
│   └── 📄 footer.html           # Shared footer
├── 📁 css/
│   └── 📄 theme.css             # Premium university theme
├── 📁 js/
│   └── 📄 include.js            # Loads navbar & footer on every page
├── 📄 index.html                # Home page
├── 📄 catalogue.html            # Browse and search books
├── 📄 signup.html               # Create an account
├── 📄 login.html                # Log in to your account
└── 📄 rent.html                 # Rent a book (login required)
```

---

## 🚀 Beginner's Guide — How to Run the Website

> **Don't know how to code? No problem!** Follow these steps exactly and you'll have the website running in 5 minutes.

### 📥 Step 1: Download the Project

#### Option A — Download as ZIP (easiest)
1. Open your web browser and go to: https://github.com/typsylad/vfu-library
2. Click the green **"Code"** button
3. Click **"Download ZIP"**
4. Once downloaded, find the ZIP file in your **Downloads** folder
5. **Right-click** the ZIP file and choose **"Extract All"** (Windows) or double-click to unzip (Mac)
6. You'll now have a folder called `vfu-library`

#### Option B — Use Git (if you have it installed)
```bash
git clone https://github.com/typsylad/vfu-library.git
```

### 💻 Step 2: Install Node.js

**Node.js is a program that lets the website run on your computer.**

#### For Windows:
1. Go to https://nodejs.org
2. Download the **LTS** version (the one on the left side, e.g., "20.x.x LTS")
3. Open the downloaded file and click **Next** through the installer (accept all defaults)
4. Restart your computer when the installer finishes

#### For Mac:
1. Go to https://nodejs.org
2. Download the **LTS** version
3. Open the downloaded `.pkg` file and click **Continue** through the installer
4. When done, you have Node.js installed

> **To check if it worked:** Open a terminal and type `node --version`. You should see something like `v20.x.x`.

### 📂 Step 3: Open the Terminal / Command Prompt

#### For Windows:
1. Press the **Windows key** on your keyboard
2. Type **"Command Prompt"** or **"cmd"**
3. Click the app that appears

#### For Mac:
1. Press **Command + Space** to open Spotlight Search
2. Type **"Terminal"**
3. Click the Terminal app that appears

### 🔧 Step 4: Navigate to the Project Folder

You need to tell the terminal where the project folder is.

#### For Windows:
```bash
cd Downloads\vfu-library
```

#### For Mac:
```bash
cd ~/Downloads/vfu-library
```

> **Troubleshooting:** If you extracted the ZIP to a different location, type `cd ` (with a space at the end), then drag-and-drop the `vfu-library` folder into the terminal window, then press **Enter**.

### 📦 Step 5: Install Dependencies

Type this command and press **Enter**:
```bash
npm install
```

You'll see some text scroll by. Wait until it finishes and you see the blinking cursor again.

### ▶️ Step 6: Start the Server

Type this command and press **Enter**:
```bash
npm start
```

You should see this message:
```
✅ VFU Library server running at http://localhost:3000
📚  15 books loaded
👤  0 users registered
📖  0 rentals on record
```

> **⚠️ IMPORTANT:** Keep this terminal window open! If you close it, the website will stop.

### 🌐 Step 7: Open the Website

1. Open your web browser (Chrome, Edge, Firefox, or Safari)
2. In the address bar at the top, type: **http://localhost:3000**
3. Press **Enter**
4. 🎉 You should see the VFU Library home page!

### 🛑 Step 8: Stopping the Server (when you're done)

Go back to the terminal window and press **Ctrl + C** on your keyboard (hold Control, then press C).

---

## 📖 How to Use the Website

| Step | What to do |
|------|------------|
| 1 | Go to the **Catalogue** page to see all available books |
| 2 | Use the **search bar** to find books by title, author, or ISBN |
| 3 | Click **Sign Up** in the top menu to create your account |
| 4 | Fill in your name, email, student ID, and password |
| 5 | Click **Login** and enter your email and password |
| 6 | Go to **Rent a Book** to borrow a book |
| 7 | Click a book from the list, choose how many days (7–30), and confirm |
| 8 | See your active rentals in the **"My Active Rentals"** section |

> **Tip:** If you see "Login Required" on the Rent page, you need to create an account first!

---

## 📡 API Endpoints (for developers)

| Method | Endpoint | What it does |
|--------|----------|--------------|
| `GET` | `/api/books` | List all books |
| `GET` | `/api/books/available` | List only available books |
| `GET` | `/api/books/:id` | Get a single book by ID |
| `PUT` | `/api/books/:id` | Update a book |
| `POST` | `/api/users/signup` | Create a new user account |
| `POST` | `/api/users/login` | Log in |
| `POST` | `/api/rentals` | Rent a book |
| `GET` | `/api/rentals/:userId` | Get your active rentals |
| `PUT` | `/api/rentals/:id/return` | Return a book |

---

## 🎨 Design System

### Colors

```
🎨 Primary:   #6B1D3A (Maroon)
🎨 Accent:    #C9A13B (Gold)
🎨 Background:#F8F4EB (Cream)
🎨 Text:      #3D3D3D (Charcoal)
```

### Fonts

- **Headings:** Playfair Display — a classic serif font for elegance
- **Body text:** Inter — a clean, modern font for easy reading

## 🛠️ Built With

| Part | Technology |
|------|-----------|
| Frontend | HTML5, CSS3, JavaScript (no frameworks) |
| Design library | Bootstrap 5.3 |
| Backend | Node.js, Express |
| Database | Simple JSON files (no database software needed!) |
| Fonts | Google Fonts |

---

## 📄 License

This project is open source under the [MIT License](LICENSE).

---

<div align="center">
  <p>Built with ❤️ for Victoria Falls University, Livingstone, Zambia</p>
  <p>
    <a href="http://localhost:3000">🏠 View the Website</a>
    &nbsp;·&nbsp;
    <a href="https://github.com/nuck118/vfu-library">📦 GitHub Repository</a>
  </p>
</div>
