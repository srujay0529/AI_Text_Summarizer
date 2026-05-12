# AI Text Summarizer

## Project Overview
AI Text Summarizer is a full-stack web application that summarizes long text and PDF documents using Natural Language Processing (NLP). The project includes summary length control, dark/light mode UI, PDF upload support, and downloadable summary reports.

---

# Features

- AI Text Summarization
- PDF File Summarization
- Short / Medium / Long Summary Options
- Dark Mode & Light Mode UI
- Download Summary as PDF
- FastAPI Backend
- React Frontend
- Hugging Face Transformers Integration
- Upload PDF Files
- Real-Time Summary Generation
- Responsive User Interface

---

# Technologies Used

## Frontend
- React.js
- Axios
- CSS
- jsPDF

## Backend
- FastAPI
- Python
- Transformers (Hugging Face)
- PyPDF2
- Uvicorn

---

# Project Structure

```text
Srujay_Kokkula_AI_Text_Summarizer/
│
├── backend/
│   ├── uploads/
│   ├── main.py
│   ├── summarizer.py
│   ├── pdf_utils.py
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── node_modules/
│
├── documentation/
│   ├── AI_Text_Summarizer_Project_Report.docx
│   └── AI_Text_Summarizer_Project_Presentation.pptx
│
└── README.md
```

---

# Installation Steps

## Step 1: Clone Repository

```bash
git clone https://github.com/your-username/AI_Text_Summarizer.git
```

---

## Step 2: Open Project Folder

```bash
cd AI_Text_Summarizer
```

---

# Backend Setup

## Step 3: Navigate to Backend

```bash
cd backend
```

## Step 4: Install Dependencies

```bash
py -m pip install -r requirements.txt
```

## Step 5: Run Backend Server

```bash
py -m uvicorn main:app --reload
```

Backend will run on:

```text
http://127.0.0.1:8000
```

---

# Frontend Setup

## Step 6: Open New Terminal

Navigate to frontend folder:

```bash
cd frontend
```

## Step 7: Install Frontend Dependencies

```bash
npm install
```

## Step 8: Install Axios

```bash
npm install axios
```

## Step 9: Start React Application

```bash
npm start
```

Frontend will run on:

```text
http://localhost:3000
```

---

# How to Use

## Text Summarization

1. Enter long text into the text box
2. Click on "Summarize Text"
3. Generated summary will appear below

---

## PDF Summarization

1. Click "Choose File"
2. Upload a PDF document
3. Click "Summarize PDF"
4. Summary will be displayed below

---

# Sample Output

## Input Text

```text
Artificial Intelligence is transforming industries worldwide by enabling automation, improving decision-making, and enhancing productivity.
```

## Generated Summary

```text
Artificial Intelligence improves automation, productivity, and decision-making across industries.
```

---

# Future Improvements

- Multi-language Summarization
- Authentication System
- Cloud Deployment
- User History Storage
- AI Chat Assistant Integration

---

# Author

## Srujay Kokkula

---

# License

This project is developed for educational and learning purposes.