
# Rabisco Radical - Renovations & Construction

This is a Next.js application for Rabisco Radical, featuring project showcases, service descriptions, and contact management.

## 🚀 How to Configure & Push to GitHub

Since you don't have a repository yet, follow these exact steps in your terminal to create one and push your code:

1. **Initialize Git locally:**
   ```bash
   git init
   ```

2. **Add all your files:**
   ```bash
   git add .
   ```

3. **Commit the initial code:**
   ```bash
   git commit -m "Initial commit: App ready for production"
   ```

4. **Create a new repository on GitHub:**
   - Go to [github.com/new](https://github.com/new).
   - Set the repository name (e.g., `rabisco-radical`).
   - **Do NOT** check "Initialize this repository with a README, .gitignore, or license" (we already have them).
   - Click "Create repository".

5. **Connect this project to your new GitHub repo:**
   *Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your actual GitHub details:*
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   ```

6. **Push your code:**
   ```bash
   git branch -M main
   git push -u origin main
   ```

## 🛠 Deployment Configuration

This project is configured for **Next.js Standalone** output. This is essential for platforms like Firebase App Hosting to function correctly.

- **Next Config:** `output: 'standalone'` is enabled in `next.config.ts`.
- **Node Version:** Ensure your hosting environment uses Node.js 18 or higher.
- **Environment Variables:** If using a Contact Form or GenAI features, remember to set your `GEMINI_API_KEY` in your hosting provider's dashboard.

## Local Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
