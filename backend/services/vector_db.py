import chromadb
from services.embedding_service import create_embedding

client = chromadb.PersistentClient(
    path="./vector_db"
)

collection = client.get_or_create_collection(
    name="mindpulse"
)

def add_problem(problem_id, text, embedding):

    collection.add(
        ids=[problem_id],
        documents=[text],
        embeddings=[embedding]
    )


def search_similar(query_embedding):

    results = collection.query(
        query_embeddings=[query_embedding],
        n_results=3
    )

    return results

def find_similar_problem(text):

    embedding = create_embedding(text)

    results = collection.query(
        query_embeddings=[embedding],
        n_results=3
    )

    return results