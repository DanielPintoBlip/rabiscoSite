
# Rabisco Radical - Renovations & Construction

This is a Next.js application for Rabisco Radical, featuring project showcases, service descriptions, and contact management.

## 🚀 How to Push to your GitHub Repository

Since you have created the repository at `https://github.com/DanielPintoBlip/rabiscoSite.git`, follow these steps in your terminal to push your code:

1. **Initialize Git locally (if not already done):**
   ```bash
   git init
   ```

2. **Add all your files:**
   ```bash
   git add .
   ```

3. **Commit the code:**
   ```bash
   git commit -m "Initial commit: App ready for production"
   ```

4. **Connect this project to your GitHub repo:**
   If you get an error saying "origin already exists", run:
   ```bash
   git remote set-url origin https://github.com/DanielPintoBlip/rabiscoSite.git
   ```
   Otherwise, run:
   ```bash
   git remote add origin https://github.com/DanielPintoBlip/rabiscoSite.git
   ```

5. **Push your code:**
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
