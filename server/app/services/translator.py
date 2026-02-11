import logging
import os
import sys
import torch

try:
    import transformers.onnx
except ImportError:
    import types
    transformers.onnx = types.ModuleType("onnx")
    sys.modules["transformers.onnx"] = transformers.onnx

from transformers import AutoModelForSeq2SeqLM, AutoTokenizer
from IndicTransToolkit.processor import IndicProcessor
from indic_transliteration import sanscript
from indic_transliteration.sanscript import transliterate

logger = logging.getLogger(__name__)

class TranslationService:
    def __init__(self):
        self.model = None
        self.tokenizer = None
        self.ip = None
        self.model_loaded = False
        self.device = "cuda" if torch.cuda.is_available() else "cpu"
        
        try:
            self._load_model()
        except Exception as e:
            logger.error(f"Init load failed: {e}")

    async def translate_to_english(self, text: str, source_lang: str) -> str:
        """
        Translate text from source_lang (e.g., 'hi') to 'en'.
        """
        if source_lang == 'en':
            return text

        if self.model_loaded:
            return self._translate_model(text, source_lang)
        else:
            msg = "❌ Translation Model NOT Loaded. Please check logs/downloads and try again."
            logger.error(msg)
            print(msg)
            raise RuntimeError(msg)

    def _is_latin(self, text: str) -> bool:
        """
        Simple heuristic: check if more than 50% of characters are Latin.
        """
        latin_count = sum(1 for char in text if 'a' <= char.lower() <= 'z')
        total_count = sum(1 for char in text if char.strip())
        if total_count == 0:
            return True
        return (latin_count / total_count) > 0.5

    def _translate_model(self, text: str, source_lang: str) -> str:
        """
        Run inference using the loaded IndicTrans2 model with script detection.
        """
        try:
            # Code mapping for IndicTrans2
            # Format: 'lang_code': ('Native_Script_Code', 'Latin_Script_Code')
            script_map = {
                'hi': ('hin_Deva', 'hin_Latn'), 
                'bn': ('ben_Beng', 'ben_Latn'), 
                'ta': ('tam_Taml', 'tam_Latn'), 
                'te': ('tel_Telu', 'tel_Latn'), 
                'mr': ('mar_Deva', 'mar_Latn'), 
                'gu': ('guj_Gujr', 'guj_Latn'),
                'kn': ('kan_Knda', 'kan_Latn'),
                'ml': ('mal_Mlym', 'mal_Latn'),
                'pa': ('pan_Guru', 'pan_Latn'),
                'or': ('ory_Orya', 'ory_Latn'),
                'ur': ('urd_Arab', 'urd_Latn'),
                'ne': ('npi_Deva', 'npi_Latn'),
                'en': ('eng_Latn', 'eng_Latn')
            }
            
            # 1. Determine Source Code & Transliterate if needed
            # Default to Native Script code
            native_code, _ = script_map.get(source_lang, ('hin_Deva', 'hin_Latn'))
            
            if self._is_latin(text):
                logger.info(f"🔤 Detected Latin script. Transliterating to Devanagari...")
                try:
                    # Transliterate ITRANS -> Devanagari
                    # Lowercase to handle Sentence Case (e.g. "Mujhe" vs "mujhe")
                    # ITRANS uses capitals for Retroflex, but users mostly use them for Shift key.
                    # This implies we lose Retroflex distinction for T/D/N but save M/S/etc.
                    clean_text = text.lower()
                    text = transliterate(clean_text, sanscript.ITRANS, sanscript.DEVANAGARI)
                    logger.info(f"   Transliterated Input: {text}")
                except Exception as ex:
                    logger.warning(f"Transliteration failed: {ex}")
                
                # After transliteration, treating it as Native Script
                src_lang_code = native_code
            else:
                src_lang_code = native_code

            tgt_lang_code = 'eng_Latn'

            # 2. Preprocess using IndicProcessor
            batch = self.ip.preprocess_batch([text], src_lang=src_lang_code, tgt_lang=tgt_lang_code)
            
            # 3. Tokenize
            inputs = self.tokenizer(
                batch, 
                truncation=True, 
                padding="longest", 
                return_tensors="pt", 
                return_attention_mask=True
            ).to(self.device)
            
            # 4. Generate
            with torch.no_grad():
                generated_tokens = self.model.generate(
                    **inputs,
                    max_length=256,
                    num_beams=5,
                    use_cache=True
                )
            
            if generated_tokens is None:
                raise ValueError("Model generation returned None")

            # 5. Decode & Postprocess
            translations = self.tokenizer.batch_decode(generated_tokens, skip_special_tokens=True)
            final_text = self.ip.postprocess_batch(translations, lang=tgt_lang_code)[0]
            
            return final_text

        except Exception as e:
            logger.error(f"Inference failed via Model: {e}")
            raise e

    def _load_model(self, model_path="ai4bharat/indictrans2-indic-en-1B"):
        """Explicitly load the model using user-provided safety pattern."""
        try:
            logger.info(f"⏳ Loading IndicTrans2 from {model_path} on {self.device}...")
            
            self.ip = IndicProcessor(inference=True)
            self.tokenizer = AutoTokenizer.from_pretrained(model_path, trust_remote_code=True)
            self.model = AutoModelForSeq2SeqLM.from_pretrained(
                model_path, 
                trust_remote_code=True,
                torch_dtype=torch.float16 if self.device == "cuda" else torch.float32
            ).to(self.device)
            
            self.model_loaded = True
            logger.info("✅ IndicTrans2 Loaded Successfully")
        except Exception as e:
            logger.error(f"❌ Failed to load IndicTrans2: {e}")
            logger.warning("Tip: Need 'IndicTransToolkit' and model downloaded.") 

    # Fallback removed as per user request


# Singleton
translation_service = TranslationService()

def get_translation_service():
    return translation_service
