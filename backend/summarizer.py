from transformers import pipeline

# Load summarization model
summarizer = pipeline("summarization", model="facebook/bart-large-cnn")

def generate_summary(text, summary_type):

    # limit very large text
    text = text[:3000]

    # Summary Length Control
    if summary_type == "short":
        max_len = 50
        min_len = 20

    elif summary_type == "medium":
        max_len = 100
        min_len = 40

    else:
        max_len = 150
        min_len = 60

    summary = summarizer(
        text,
        max_length=max_len,
        min_length=min_len,
        do_sample=False
    )

    return summary[0]['summary_text']