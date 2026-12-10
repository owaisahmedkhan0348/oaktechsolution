## Fix: "Environment variables with a public framework prefix cannot use `visibility: secret`"

This error occurs in Vercel when you try to set environment variables that have framework auto-prefixes (like `VITE_` for Vite/React or framework-specific prefixes) to **visibility: secret**. Vercel requires these to use **visibility: config** instead.

### The 2 environment variables that need this fix:

| Variable | Current prefix | Required visibility |
|---|---|---|
| `VITE_API_URL` | `VITE_` (public framework prefix) | `config` (not `secret`) |
| `CORS_ORIGIN` | Framework-backed backend variable | `config` (not `secret`) |

### How to fix in the Vercel Dashboard:

**1. For the Frontend (Vite/React project):**
- Go to your Vercel dashboard → Select the frontend project → **Settings** → **Environment Variables**
- Find `VITE_API_URL`
- Click the visibility dropdown → Select **`config`** (instead of `secret`)
- Click **Save**

**2. For the Backend (Express project):**
- Go to your Vercel dashboard → Select the backend project → **Settings** → **Environment Variables**
- Find `CORS_ORIGIN`
- Click the visibility dropdown → Select **`config`** (instead of `secret`)
- Click **Save**

### Why this matters:
- `visibility: secret` encrypts the variable and hides it from logs/builds - but Vercel auto-prefixes certain variables as "public" and doesn't allow secret visibility
- `visibility: config` makes the variable available at runtime without the encryption/hidden restrictions that conflict with framework prefixes

### After fixing:
- Redeploy both the frontend and backend projects
- The "Origin not allowed by CORS" login/admin error should be resolved (combined with the CORS_ORIGIN update you already made to `.env`)
- The IT Services page should continue working correctly

### If you're adding these variables via the CLI:
```
vercel env add VITE_API_URL your-frontend-project config
vercel env add CORS_ORIGIN your-backend-project config
```

**Summary:** Change the visibility of `VITE_API_URL` and `CORS_ORIGIN` from `secret` to `config` in their respective Vercel projects, then redeploy.