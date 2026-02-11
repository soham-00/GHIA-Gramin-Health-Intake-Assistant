import logging
import json
import os
from typing import List, Dict, Tuple
import numpy as np

# Try importing, handle missing dependency gracefully
try:
    from sentence_transformers import SentenceTransformer
    from sklearn.metrics.pairwise import cosine_similarity
    HAS_ML = True
except ImportError:
    HAS_ML = False

logger = logging.getLogger(__name__)

class DrugNormalizer:
    def __init__(self):
        self.model = None
        self.generic_embeddings = None
        self.generics = []
        self.generic_descriptions = {}
        
        # Load targets from JSON to avoid hardcoding
        self._load_targets()

        if HAS_ML:
            self._init_model()

    def _load_targets(self):
        """Load drug patterns from external JSON file."""
        try:
            # Use absolute path relative to this file (app/services/drug_normalizer.py)
            # data is in app/data/drug_patterns.json
            base_dir = os.path.dirname(os.path.abspath(__file__)) # app/services
            app_dir = os.path.dirname(base_dir) # app
            json_path = os.path.join(app_dir, "data", "drug_patterns.json")
            
            if os.path.exists(json_path):
                with open(json_path, 'r') as f:
                    data = json.load(f)
                    self.generic_descriptions = data.get("generics", {})
                    logger.info(f"✅ Loaded {len(self.generic_descriptions)} drug patterns from {json_path}")
            else:
                logger.warning(f"⚠️ Drug patterns file not found at {json_path}")
        except Exception as e:
            logger.error(f"Failed to load drug patterns: {e}")

    def _init_model(self):
        try:
            logger.info("🧠 Loading Drug Normalizer Model (MiniLM)...")
            self.model = SentenceTransformer('all-MiniLM-L6-v2')
            
            # Pre-compute embeddings for targets
            self.generics = list(self.generic_descriptions.keys())
            descriptions = list(self.generic_descriptions.values())
            
            if descriptions:
                self.generic_embeddings = self.model.encode(descriptions)
                logger.info(f"✅ Drug Normalizer Loaded with {len(self.generics)} targets")
            else:
                logger.warning("⚠️ No drug targets loaded!")
                
        except Exception as e:
            logger.error(f"❌ Failed to load MiniLM: {e}")
            self.model = None

    def normalize(self, text: str, threshold: float = 0.25) -> Tuple[str, float]:
        """
        Input: "Dolo 650"
        Output: ("Paracetamol", 0.75)
        """
        if not self.model or not HAS_ML:
            msg = "❌ Drug Normalizer Model NOT Loaded. Cannot normalize."
            logger.error(msg)
            print(msg)
            return text, 0.0 # Or return None if preferred, but existing type hint says Tuple[str, float]

        clean_text = text.lower().strip()

        # Encode input
        input_vec = self.model.encode([clean_text])
        
        # Calculate similarity
        if self.generic_embeddings is not None and len(self.generic_embeddings) > 0:
            similarities = cosine_similarity(input_vec, self.generic_embeddings)[0]
            
            # Find best match
            best_idx = np.argmax(similarities)
            best_score = similarities[best_idx]
            
            if best_score >= threshold:
                best_match = self.generics[best_idx]
                return best_match, float(best_score)
        
        return text.title(), 0.0

drug_normalizer = DrugNormalizer()

def get_drug_normalizer():
    return drug_normalizer
