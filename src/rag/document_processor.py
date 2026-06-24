"""
Document ingestion and chunking module for RAG pipeline.
"""
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain_community.document_loaders import PyPDFLoader, TextLoader
from pathlib import Path
from typing import List
from src.config import logger, error_boundary

class DocumentProcessor:
    def __init__(self, chunk_size: int = 1000, chunk_overlap: int = 200):
        self.text_splitter = RecursiveCharacterTextSplitter(
            chunk_size=chunk_size,
            chunk_overlap=chunk_overlap,
            length_function=len,
            is_separator_regex=False,
        )

    @error_boundary
    def load_documents(self, directory_path: str) -> List:
        """
        Loads all PDF and TXT documents from a directory.
        """
        path = Path(directory_path)
        logger.info(f"Loading documents from {path}")
        if not path.exists():
            logger.warning(f"Directory {path} does not exist. Returning empty list.")
            return []
            
        docs = []
        for file_path in path.glob('*.txt'):
            loader = TextLoader(str(file_path), encoding='utf-8')
            docs.extend(loader.load())
            
        for file_path in path.glob('*.pdf'):
            try:
                loader = PyPDFLoader(str(file_path))
                docs.extend(loader.load())
            except Exception as e:
                logger.error(f"Failed to load PDF {file_path}: {e}")
                
        logger.info(f"Loaded {len(docs)} documents.")
        return docs

    @error_boundary
    def process_documents(self, documents: List) -> List:
        """
        Splits documents into smaller chunks for vectorization.
        """
        logger.info(f"Chunking {len(documents)} documents...")
        chunks = self.text_splitter.split_documents(documents)
        logger.info(f"Created {len(chunks)} chunks.")
        return chunks
