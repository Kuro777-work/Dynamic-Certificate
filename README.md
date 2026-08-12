# CertifyGen — Dynamic Certificate Generator

## 📌 Project Overview

**CertifyGen** is a simple web-based certificate generation application built using **HTML, CSS, and JavaScript**.

The application allows users to enter certificate details such as the recipient's name, roll number, course, and instructor. After submitting the form, the application dynamically generates a certificate containing the entered information and the current date. The generated certificate can then be downloaded as a PDF.

---

## ❓ Problem Statement

Creating certificates manually for students or course participants can be repetitive and time-consuming. Each certificate requires information such as the recipient's name, roll number, course, instructor, and date to be entered and formatted correctly.

The goal of this project is to develop a simple web application that:

- Collects certificate information through a form.
- Automatically inserts the entered information into a predefined certificate layout.
- Generates the current date automatically.
- Provides a preview of the generated certificate.
- Allows the user to download the certificate as a PDF.

This project demonstrates how frontend technologies can be used to automate a simple but practical document-generation task.

---

## ✨ Features

- Enter recipient's full name
- Enter roll number
- Enter course name
- Enter instructor name
- Automatically generate the current date
- Dynamically generate the certificate
- Preview the generated certificate
- Download certificate as a PDF
- Download button is kept outside the certificate
- Clean and simple user interface
- No backend required

---

## 🛠️ Technologies Used

| Technology | Purpose |
|------------|---------|
| HTML5 | Creates the form and certificate structure |
| CSS3 | Handles styling, layout, colors, spacing, and borders |
| JavaScript | Handles form submission and dynamic certificate generation |
| html2pdf.js | Converts the certificate HTML element into a PDF |

---

# 🚶 Project Walkthrough

                    START
                      │
                      ▼
                Display Form
                      │
                      ▼
             User enters details
                      │
                      ▼
                Submit Form
                      │
                      ▼
              preventDefault()
                      │
                      ▼
              Read input values
                      │
                      ▼
          Update certificate content
                      │
                      ▼
           Generate current date
                      │
                      ▼
             Display certificate
                      │
                      ▼
          Display Download button
                      │
                      ▼
           User clicks Download
                      │
                      ▼
                html2pdf.js
                      │
                      ▼
               Generate PDF
                      │
                      ▼
                     END
