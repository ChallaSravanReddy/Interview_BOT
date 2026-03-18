from sentence_transformers import SentenceTransformer, util

# Keep this lazy loaded if possible, as it takes time to load
model = None

def get_similarity_score(ideal_answer: str, user_answer: str) -> float:
    global model
    if model is None:
        # Load a small, fast model
        model = SentenceTransformer('all-MiniLM-L6-v2')
    
    embeddings1 = model.encode(ideal_answer, convert_to_tensor=True)
    embeddings2 = model.encode(user_answer, convert_to_tensor=True)

    cosine_scores = util.cos_sim(embeddings1, embeddings2)
    return float(cosine_scores[0][0])
