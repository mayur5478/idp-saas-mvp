from pydantic import BaseModel

class Invoice(BaseModel):
    id: int
    file_url: str
    extracted_text: str
