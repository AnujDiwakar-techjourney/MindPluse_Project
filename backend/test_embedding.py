# test_embedding.py

from services.embedding_service import create_embedding

embedding = create_embedding(
    "I am worried about placements"
)

print(len(embedding))
print(embedding[:5])
