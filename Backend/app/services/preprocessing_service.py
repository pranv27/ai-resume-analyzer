import nltk
from nltk.corpus import stopwords
from nltk.tokenize import word_tokenize
from app.utils.text_cleaner import clean_text

# Ensure necessary NLTK data is downloaded
try:
    nltk.data.find('corpora/stopwords')
    nltk.data.find('tokenizers/punkt')
except LookupError:
    nltk.download('stopwords')
    nltk.download('punkt')

class PreprocessingService:
    @staticmethod
    def preprocess(text: str) -> str:
        # Basic cleaning
        text = clean_text(text)
        
        # Tokenization
        tokens = word_tokenize(text)
        
        # Remove stopwords
        stop_words = set(stopwords.words('english'))
        filtered_tokens = [w for w in tokens if not w in stop_words and len(w) > 1]
        
        return " ".join(filtered_tokens)
