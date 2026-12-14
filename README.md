# 🎓 Student Database Management System

A clean, responsive web app to manage student records. Add, edit, delete, search, filter and sort students, with live statistics and automatic letter grades. No installation or server needed.

Built after attending the **Java Full Stack Workshop** organized by the Department of Artificial Intelligence & Data Science, MET BKC Institute of Engineering, Nashik.

🌐 **Live demo:** https://sahillatipa070-ship-it.github.io/STUDENT-DATABASE/

---

## ✨ Features

- Add, edit and delete student records
- Search by name, roll number or email
- Filter by course and year
- Sort any column (click the header, click again to reverse)
- Live statistics: total students, average GPA, top GPA
- Automatic letter grade from GPA (A+, A, B, C, D, F)
- Form validation: duplicate roll numbers, GPA outside 0–10, invalid email
- Delete confirmation to avoid mistakes
- Responsive layout with light and dark mode
- Data saved in the browser (localStorage)

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| Structure | HTML5 |
| Styling | CSS3 (responsive, light/dark theme) |
| Logic | JavaScript (CRUD, search, sort, validation) |
| Storage | Browser localStorage |
| Database design | SQL (`database/schema.sql`) |
| Version control | Git & GitHub |
| Hosting | GitHub Pages |

## 📁 Project Structure

```
student-database/
├── index.html            # Page layout
├── css/
│   └── style.css         # Styling and themes
├── js/
│   └── app.js            # App logic
├── database/
│   └── schema.sql        # SQL schema for a real database
└── README.md
```

## 🚀 Getting Started

1. Clone the repository
   ```bash
   git clone https://github.com/sahillatipa070-ship-it/STUDENT-DATABASE.git
   ```
2. Open the folder
   ```bash
   cd STUDENT-DATABASE
   ```
3. Open `index.html` in any modern browser (Chrome, Edge, Firefox, Safari).

## 🗄️ Database Schema

`database/schema.sql` defines four tables for use with MySQL or PostgreSQL:

- `courses`: course names
- `students`: roll number, name, course, year, GPA, date of birth, email, phone
- `subjects`: subjects linked to courses
- `marks`: marks per student per subject

## ⚠️ Note

Records are stored in your browser only. They are not shared between devices or users, and clearing browser data removes them.

## 🔜 Future Improvements

- Spring Boot REST API backend
- MySQL database with JDBC
- React front end
- Attendance and per-subject marks
- Export records to CSV

## 🙏 Acknowledgements

- Dr. Shyamrao V Gumaste Sir, Head of Department, AI & DS
- Nilesh Ahire Sir, Class Coordinator
- Sejal Kalekar, workshop trainer

## 👤 Author

**Sahil**
GitHub: [@sahillatipa070-ship-it](https://github.com/sahillatipa070-ship-it)
