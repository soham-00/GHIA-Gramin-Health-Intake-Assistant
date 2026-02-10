"""
Medical NER Service
Wraps MedCAT (Medical Concept Annotation Toolkit) to extract SNOMED CT concepts.

Features:
- Loads MedCAT model from disk if available.
- Falls back to "Keyword Search" (Mock) if model is missing (for easy dev setup).
- Standardization: Maps text -> SCTID (SNOMED Concept ID).
"""

import logging
import os
from typing import List, Dict, Any

logger = logging.getLogger(__name__)

class MedicalNERService:
    def __init__(self, model_path: str = "models/medcat_model_pack"):
        self.cat = None
        self.model_loaded = False
        self._load_model(model_path)

    def _load_model(self, model_path: str):
        """Try to load MedCAT from folder or zip."""
        # Check for ZIP version if folder missing
        if not os.path.exists(model_path) and os.path.exists(model_path + ".zip"):
            model_path = model_path + ".zip"

        if os.path.exists(model_path):
            try:
                from medcat.cat import CAT
                logger.info(f"⏳ Loading MedCAT from {model_path}...")
                self.cat = CAT.load_model_pack(model_path)
                self.model_loaded = True
                logger.info(f"✅ MedCAT loaded successfully")
            except ImportError as e:
                logger.error(f"⚠️ MedCAT load failed: {e}")
            except Exception as e:
                logger.error(f"❌ Failed to load MedCAT: {e}")
        else:
            logger.error(f"⚠️ MedCAT model not found at {model_path} (or .zip). Please download it manually.")

    def extract_concepts(self, text: str) -> List[Dict[str, Any]]:
        """
        Extract medical concepts from text.
        Returns: list of {cui, name, confidence, sctid}
        """
        if self.model_loaded and self.cat:
            return self._extract_medcat(text)
        else:
            msg = "❌ MedCAT Model NOT Loaded. Please download 'medcat_model_pack' manually."
            logger.error(msg)
            print(msg)
            return []

    def _extract_medcat(self, text: str) -> List[Dict[str, Any]]:
        result = self.cat.get_entities(text)
        entities = result.get('entities', [])
        
        # Handle MedCAT v1.2+ where entities is a dict {id: entity_dict}
        if isinstance(entities, dict):
            entities = entities.values()
            
        results = []
        for ent in entities:
            results.append({
                "name": ent.get('name') or ent.get('pretty_name'),
                "cui": ent.get('cui'),
                "sctid": ent.get('id'),
                "confidence": ent.get('confidence_score', ent.get('acc', 0.0)),
                "type": ent.get('types', ['Unknown'])[0],
                "source": "medcat"
            })
        return results

    # Fallback removed as per user request

# Singleton
ner_service = MedicalNERService()

def get_ner_service():
    return ner_service
