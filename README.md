# NotesGenie · AI study assistant

[Open NotesGenie](https://notes-summarizer-puce.vercel.app/) · [API](docs/api.md) · [Architecture](docs/architecture.md) · [Deployment](docs/deployment.md)

Upload a source, ask questions about it and test your understanding with a quiz or written assessment. The dashboard keeps a history for each source.

## How it works

- **Extraction** — Express accepts files up to 25 MB. PDF text, DOCX and TXT use format-specific readers. Images use Tesseract OCR. Scanned PDFs may need conversion to images first.
- **Source-based Q&A** — [Passage selection](backend/services/study.cjs) ranks overlapping sections by matching words and sends up to six passages in document order to Gemini. Synonyms and OCR errors can reduce accuracy.
- **Quiz integrity** — [Quiz sessions](backend/models/QuizSession.cjs) keep the key on the server until submission. The API checks source ownership, grades choices and records the result. Written assessments use Gemini feedback.
- **Limits** — Notes, quizzes and written assessments use the first 12,000 characters. Ask uses a similar budget across the document. Review answers against the source. Extracted content is stored in MongoDB and selections are shared with the AI provider. Use non-sensitive samples.

## Run locally

Use Node.js 24, npm, a development MongoDB database and a Gemini key. Clone the repository and open two terminals.

| Directory | Commands | Configuration before starting |
| --- | --- | --- |
| `backend/` | `npm ci`, `npm test`, `npm start` | Copy `.env.example` to `.env`. Set `MONGO_URI`, `GEMINI_API_KEY`, a private random `JWT_SECRET` and `FRONTEND_URL=http://localhost:5173`. |
| `frontend/` | `npm ci`, `npm run dev` | Put `VITE_API_URL=http://localhost:5000` in `.env`. |

Open the Vite URL. Register a test account, upload a short text file, ask a question and submit a quiz. Check the result in activity history. Backend tests run without a database or AI key.

## Deployment

Deploy the API and UI together. Existing quiz sessions must restart after the API change. Build the frontend with `npm run build` and serve `dist/`. Set the production frontend origin on the API and the backend origin on the frontend. See the [deployment guide](docs/deployment.md).

## Code tour

[Server routes](backend/server.cjs) · [Gemini adapter](backend/services/gemini.cjs) · [Source workspace](frontend/src/FileUpload.jsx) · [Quiz UI](frontend/src/QuizModal.jsx)

Built by [Shiva Kumar Kudumula](https://github.com/shiva-kudumula).
