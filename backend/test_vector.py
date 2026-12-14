from services.embedding_service import create_embedding
from services.vector_db import add_problem

text = "I am worried about placements"

embedding = create_embedding(text)

add_problem(
    "1",
    text,
    embedding
)

print("Stored Successfully")