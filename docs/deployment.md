The project uses a separate deployment for the frontend and backend.

```text
                    GitHub
                      │
             ┌────────┴────────┐
             │                 │
             ▼                 ▼
          Vercel             Render
             │                 │
             ▼                 ▼
        React Frontend    Node + Express
                               │
                       ┌───────┴────────┐
                       │                │
                       ▼                ▼
                 MongoDB Atlas      Gemini API
```

---

# Backend Deployment

The backend is deployed as a Render Web Service.

### Root Directory

```text
backend
```

### Build Command

```text
npm install
```

### Start Command

```text
npm start
```

### Required Environment Variables

```text
NODE_ENV=production
MONGO_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
JWT_SECRET=your_secret
FRONTEND_URL=https://your-frontend.vercel.app
```

Render provides the production `PORT`.

After deployment, Render provides a backend URL such as:

```text
https://your-backend-service.onrender.com
```

---

# Frontend Deployment

The frontend is deployed on Vercel.

### Root Directory

```text
frontend
```

### Build Command

```text
npm run build
```

### Output Directory

```text
dist
```

### Environment Variable

```text
VITE_API_URL=https://your-backend-service.onrender.com
```

The production frontend then communicates with the Render backend.

---

# Production Architecture

```text
User
 │
 ▼
Vercel
 │
 │ VITE_API_URL
 ▼
Render
 │
 ├──────────────► MongoDB Atlas
 │
 └──────────────► Gemini API
```

This separates the frontend hosting, backend hosting, database, and AI service.

---
