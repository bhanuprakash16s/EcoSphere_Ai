"""
Vector database management and retrieval module using ChromaDB and Gemini Embeddings.
"""
from langchain_google_genai import GoogleGenerativeAIEmbeddings, ChatGoogleGenerativeAI
from langchain_community.vectorstores import Chroma
from typing import List, Dict
import os
from src.config import settings, logger, error_boundary

class SustainabilityAssistant:
    def __init__(self):
        # We need the API key for Gemini
        os.environ["GOOGLE_API_KEY"] = settings.GEMINI_API_KEY
        
        self.embeddings = GoogleGenerativeAIEmbeddings(model="models/embedding-001")
        self.llm = ChatGoogleGenerativeAI(model="gemini-1.5-pro", temperature=0.3)
        self.db_dir = settings.CHROMA_DB_DIR
        self.vector_store = None
        
    @error_boundary
    def initialize_db(self, chunks: List = None):
        """
        Initializes or loads the ChromaDB vector store.
        If chunks are provided, they are added to the new/existing store.
        """
        logger.info(f"Initializing Vector Store at {self.db_dir}")
        if chunks:
            self.vector_store = Chroma.from_documents(
                documents=chunks,
                embedding=self.embeddings,
                persist_directory=self.db_dir,
                collection_name="sustainability_docs"
            )
            self.vector_store.persist()
            logger.info(f"Stored {len(chunks)} chunks in Vector DB.")
        else:
            self.vector_store = Chroma(
                persist_directory=self.db_dir,
                embedding_function=self.embeddings,
                collection_name="sustainability_docs"
            )
            logger.info("Loaded existing Vector DB.")

    @error_boundary
    def query(self, question: str) -> Dict:
        """
        Queries the RAG system with a user question.
        """
        if not self.vector_store:
            self.initialize_db()
            
        logger.info(f"Querying Assistant: {question}")
        
        retriever = self.vector_store.as_retriever(search_kwargs={"k": 3})
        docs = retriever.invoke(question)
        context_str = "\n\n".join([doc.page_content for doc in docs])
        
        prompt = (
            "You are an expert Sustainability AI Assistant for the EcoSphere AI platform. "
            "Use the following pieces of retrieved context to answer the user's question. "
            "If you don't know the answer based on the context, state that clearly but "
            "provide general knowledge if appropriate. Keep your answers concise and actionable. \n\n"
            f"Context: {context_str}\n\n"
            f"Question: {question}"
        )

        try:
            response = self.llm.invoke(prompt)
            logger.info("Query successfully answered.")
            return {
                "answer": response.content,
                "context": [doc.page_content for doc in docs]
            }
        except Exception as e:
            logger.error(f"Error querying LLM: {e}")
            return {
                "answer": "I'm currently unable to connect to the LLM service. Please check your API key and connection.",
                "context": []
            }

    @error_boundary
    def generate_awareness_insight(self) -> str:
        """
        Generates a dynamic climate and pollution awareness fact or insight.
        """
        prompt = (
            "You are an expert Sustainability AI Assistant. "
            "Generate a brief, engaging, and impactful fact or insight about climate change, "
            "pollution awareness, or urban sustainability. Keep it under 3 sentences and highly actionable."
        )
        try:
            response = self.llm.invoke(prompt)
            return response.content
        except Exception as e:
            logger.error(f"Error generating awareness insight: {e}")
            return "Small daily actions, like using public transport or reducing energy consumption, can significantly lower your carbon footprint."

    @error_boundary
    def generate_data_driven_recommendations(self, context_data: str = "") -> str:
        """
        Generates data-driven eco-friendly recommendations based on optional context.
        """
        prompt = (
            "You are an expert Sustainability AI Assistant. "
            "Based on the following data context (if any), generate 3 actionable, data-driven "
            "eco-friendly recommendations to improve sustainability, reduce waste, or save energy. "
            "Keep each recommendation concise and impactful.\n\n"
            f"Data Context: {context_data}"
        )
        try:
            response = self.llm.invoke(prompt)
            return response.content
        except Exception as e:
            logger.error(f"Error generating recommendations: {e}")
            return "1. Turn off unused appliances.\n2. Opt for reusable products.\n3. Monitor your daily energy usage."
