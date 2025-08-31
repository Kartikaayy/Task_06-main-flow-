# Task_06-main-flow-
Task 6 adds Update and Search features to the Products/Buyers management app. Users can edit existing records via a modal form, with fields pre-filled for accuracy, and perform fast searches with filters for products or buyers. For smooth execution, the project must be run in WebStorm only.

## 📌 Overview
This project extends **Task 5** by adding **Update** and **Search** functionalities to the Products/Buyers management system. Users can now update existing records through a modal form with pre-filled fields and search across products or buyers using filters and keywords.

## ✨ Features
- Add new Products/Buyers (Task 5 base).
- Edit existing records with a modal update form.
- Pre-filled fields for easy and accurate editing.
- Search by name, category, email, or location.
- Filter between Products, Buyers, or All.
- Responsive UI with a modern look and modal animations.

## ⚡ Technologies Used
- **HTML5**, **CSS3**, **JavaScript (Vanilla JS)**
- **JSON Server** for mock backend
- **WebStorm IDE** for smooth execution

## 🚀 Setup & Run
1. Install [Node.js](https://nodejs.org/).
2. Install JSON Server globally:
   ```bash
   npm install -g json-server

3.Start JSON Server:

json-server --watch db.json --port 3000

4.Open the project in WebStorm only and run index.html.

📂 Files
index.html → UI for managing records
style.css → Styling (modern look with modal support)
script.js → CRUD, Update, and Search logic
db.json → Sample Products & Buyers data
