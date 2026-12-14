from services.embedding_service import create_embedding
from services.vector_db import find_similar_problem, search_similar

query = "I am scared I won't get a job"

results = find_similar_problem(query)

embedding = create_embedding(query)
results = search_similar(embedding)

print(results)