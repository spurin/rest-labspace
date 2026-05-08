import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .routes.character import router as character_router

app = FastAPI(
    title="REST Labspace API",
    description=(
        "Hands-on REST teaching API. Suggested tutorial flow:\n\n"
        "1. **GET** `/api/character` - read current state\n"
        "2. **PUT** `/api/character/hair` - replace one full sub-resource\n"
        "3. **PUT** `/api/character/accessories/glasses` - turn glasses on\n"
        "4. **DELETE** `/api/character/accessories/glasses` - remove glasses\n"
        "5. **PATCH** `/api/character` - change multiple small things at once\n"
        "6. **POST** `/api/character/interactions` - trigger an interaction (e.g. wink)\n"
    ),
    version="0.1.0",
)

cors_origins = os.environ.get(
    "CORS_ORIGINS",
    "http://localhost:3030,http://localhost:5173",
).split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(character_router)


@app.get("/health", include_in_schema=False)
def health() -> dict[str, str]:
    return {"status": "ok"}
