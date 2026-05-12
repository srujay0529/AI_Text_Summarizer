from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware

from summarizer import generate_summary
from pdf_utils import extract_text_from_pdf

app = FastAPI()

# Allow frontend connection
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Home route
@app.get("/")
def home():
    return {"message": "AI Text Summarizer API Running"}

# Text summarization
@app.post("/summarize-text/")
async def summarize_text(
    text: str = Form(...),
    length: str = Form(...)
):

    summary = generate_summary(text, length)

    return {
        "summary": summary
    }

# PDF summarization
@app.post("/summarize-pdf/")
async def summarize_pdf(
    file: UploadFile = File(...),
    length: str = Form(...)
):

    pdf_text = extract_text_from_pdf(file.file)

    summary = generate_summary(pdf_text, length)

    return {
        "summary": summary
    }