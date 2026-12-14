-- Optional: SQL schema if you later move to a real database (MySQL / PostgreSQL)
CREATE TABLE courses (
  course_id   INT PRIMARY KEY,
  course_name VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE students (
  student_id  INT PRIMARY KEY,
  roll_no     VARCHAR(20) NOT NULL UNIQUE,
  full_name   VARCHAR(100) NOT NULL,
  course_id   INT NOT NULL REFERENCES courses(course_id),
  year        SMALLINT CHECK (year BETWEEN 1 AND 4),
  gpa         DECIMAL(4,2) CHECK (gpa BETWEEN 0 AND 10),
  dob         DATE,
  email       VARCHAR(120),
  phone       VARCHAR(20)
);

CREATE TABLE subjects (
  subject_id   INT PRIMARY KEY,
  subject_name VARCHAR(100) NOT NULL,
  course_id    INT REFERENCES courses(course_id)
);

CREATE TABLE marks (
  student_id INT REFERENCES students(student_id),
  subject_id INT REFERENCES subjects(subject_id),
  marks      DECIMAL(5,2),
  PRIMARY KEY (student_id, subject_id)
);
