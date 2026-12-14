```text
                     ┌─────────────────────┐
                     │        User         │
                     └──────────┬──────────┘
                                │
                                ▼
                     ┌─────────────────────┐
                     │ React + Vite       │
                     │ Frontend           │
                     └──────────┬──────────┘
                                │
                                │ HTTP API
                                ▼
                     ┌─────────────────────┐
                     │ Node.js + Express  │
                     │ Backend            │
                     └──────┬──────┬──────┘
                            │      │
                ┌───────────┘      └────────────┐
                ▼                               ▼
       ┌─────────────────┐             ┌─────────────────┐
       │ MongoDB Atlas   │             │   Gemini API    │
       │                 │             │                 │
       │ Users           │             │ Ask             │
       │ Sources         │             │ Quiz            │
       │ Quiz Attempts   │             │ Assessment      │
       │ Activity        │             │ Evaluation      │
       └─────────────────┘             └─────────────────┘

                         File Processing
                               │
              ┌────────────────┼────────────────┐
              ▼                ▼                ▼
          PDF Parse        DOCX Parse       Image OCR
        pdf-parse          mammoth          Tesseract.js
```

---
