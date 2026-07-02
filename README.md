# 📝 SharedNotes

SharedNotes is a minimalist, lightweight full-stack web application designed for creating, reading, and deleting digital text notes instantly. Built using the modern MERN stack ecosystem (MongoDB, Express, Node.js, and Vanilla JavaScript), this project bypasses heavy frontend frameworks to demonstrate core web fundamentals, seamless asynchronous DOM rendering, and clean RESTful API architecture.

---

## 🏗️ System Architecture & Data Flow

The project follows a classic client-server architecture model. Frontend client triggers are translated into asynchronous HTTP requests, processed by an Express routing application layer, and managed using object data modeling (ODM) via Mongoose inside a persistent database instance.


[ Client Browser ] ----( Fetch API: GET/POST/DELETE )----> [ Node.js / Express Server ]
^                                                            |
|                                                   ( Mongoose Schema )
|                                                            v
[ DOM Auto-Refresh ] <--------------- ( JSON Response ) ------- [ MongoDB Instance ]

---

## 🛠️ Tech Stack & Dependencies

* **Frontend:** HTML5, CSS3, Vanilla JavaScript (ES6 Modules & Fetch API)
* **Backend Server:** Node.js, Express.js (REST Framework Architecture)
* **Database Broker:** MongoDB, Mongoose ODM
* **Cross-Origin Communication:** CORS Middleware

---

## 📂 Project Structure

```text
SharedNotes/
│
├── server.js          # Unified Express server, DB configurations & REST endpoints
├── index.html         # User Interface layout, styling rules, and DOM event bindings
├── package.json       # Node package manager configuration and dependencies
└── README.md          # Documentation file
```
🚦 Getting Started & Installation
Prerequisites

Before running the project locally, ensure you have the following frameworks installed:

    Node.js (v16.x or higher recommended) -> Download Node.js

    MongoDB Community Server (Local instance running on default port 27017)

1. Project Initialization

Clone or create a clean project directory named SharedNotes, navigate into it using your terminal, and initialize the system environment:
npm init -y

2. Install Server Dependencies

Execute the following installation command to fetch required runtime middleware dependencies directly from the registry:
npm install express mongoose cors

3. Database System Verification

Ensure that your local MongoDB daemon is active. You can verify it by checking the status of the MongoDB service in your operating system control manager or running the client shell:
mongosh

🚀 Running the Application
Step 1: Spin Up the Engine (Backend Server)
Execute the launch utility via node environment runtime engine inside your project root folder terminal:
node server.js
Console output signature message should verify: Server running on port 5000

Step 2: Open the Frontend Interface
There is no build tool chain requirement (No Webpack, Vite, or Babel needed).
Simply open the index.html file using any web browser interface, or use a code editor plugin like VS Code Live Server to execute it locally.
