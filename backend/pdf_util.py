"""PDF text extraction utility."""
import pdfplumber
import re
from typing import BinaryIO
from io import BytesIO


def extract_text_from_pdf(pdf_file: BinaryIO) -> str:
    """
    Extract and clean text from PDF file.
    
    Args:
        pdf_file: Binary file object (e.g., from UploadFile)
        
    Returns:
        str: Cleaned text with preserved dates and structure
    """
    try:
        pdf_bytes = _read_pdf_bytes(pdf_file)
        if not pdf_bytes:
            return ""

        text_content = []

        with pdfplumber.open(BytesIO(pdf_bytes)) as pdf:
            for page in pdf.pages:
                page_text = page.extract_text() or ""
                if page_text.strip():
                    text_content.append(page_text)

        # Join all pages
        full_text = "\n".join(text_content)

        # If extracted text is too short or missing, fall back to OCR
        if not _has_meaningful_text(full_text):
            ocr_text = _ocr_extract_text(pdf_bytes)
            full_text = ocr_text or full_text

        # Clean the text
        cleaned_text = clean_text(full_text)
        return cleaned_text

    except Exception as e:
        print(f"PDF extraction error: {e}")
        return ""


def _read_pdf_bytes(pdf_file: BinaryIO) -> bytes:
    try:
        if hasattr(pdf_file, "read"):
            data = pdf_file.read()
            return data if isinstance(data, (bytes, bytearray)) else b""
        return b""
    finally:
        try:
            pdf_file.seek(0)
        except Exception:
            pass


def _has_meaningful_text(text: str) -> bool:
    if not text:
        return False
    if len(text.strip()) < 40:
        return False
    letter_count = len(re.findall(r"[A-Za-z\u0900-\u097F]", text))
    return letter_count >= 20


def _ocr_extract_text(pdf_bytes: bytes) -> str:
    try:
        from pdf2image import convert_from_bytes
        import pytesseract
    except Exception as e:
        print(f"OCR dependencies missing: {e}")
        return ""

    try:
        images = convert_from_bytes(pdf_bytes, dpi=300)
        text_content = []
        for image in images:
            page_text = pytesseract.image_to_string(image, lang="eng+hin")
            if page_text.strip():
                text_content.append(page_text)
        return "\n".join(text_content)
    except Exception as e:
        print(f"OCR extraction error: {e}")
        return ""


def clean_text(text: str) -> str:
    """
    Clean extracted text while preserving important information.
    
    - Removes excessive whitespace
    - Preserves bullet points
    - Preserves dates
    - Removes common headers/footers
    """
    # Remove common header/footer patterns
    text = re.sub(r'Page \d+ of \d+', '', text, flags=re.IGNORECASE)
    text = re.sub(r'^\d+\s*$', '', text, flags=re.MULTILINE)
    
    # Normalize whitespace while preserving line breaks
    lines = text.split('\n')
    cleaned_lines = []
    
    for line in lines:
        # Strip whitespace but keep non-empty lines
        line = line.strip()
        if line:
            cleaned_lines.append(line)
    
    # Rejoin with single line breaks
    cleaned_text = '\n'.join(cleaned_lines)
    
    # Remove excessive blank lines (more than 2 consecutive)
    cleaned_text = re.sub(r'\n{3,}', '\n\n', cleaned_text)
    
    return cleaned_text
