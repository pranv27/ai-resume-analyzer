import re
import string

def clean_text(text: str) -> str:
    # Convert to lowercase
    text = text.lower()
    
    # Remove special characters and numbers (keeping only letters and spaces)
    # Note: Some skills might have numbers (e.g., C++), so we might need a more sophisticated regex.
    # For now, let's keep alphanumeric characters to avoid losing "C++" (handled as "C") if we are not careful.
    # A better approach might be to keep specific special characters.
    
    # Simple cleaning: remove newlines and extra spaces
    text = re.sub(r'\s+', ' ', text)
    
    # Remove punctuation but keep some for skills like C++, C#, .NET
    # This is tricky. Let's start with basic cleaning.
    return text.strip()
