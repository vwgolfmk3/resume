# Deployment Guide

The "Gemini platform" is an AI model, not a web hosting service. However, your website is built with standard technologies (**React + Vite**) that can be deployed for **free** on top-tier global platforms.

I recommend **Vercel** or **Netlify**. Both are free for personal projects and extremely fast.

## Option 1: Vercel (Recommended) & Netlify

### Prerequisites
1.  **GitHub Account**: You need a GitHub account to store your code.
2.  **Git Installed**: You already have this.

### Steps
1.  **Create a New Repository on GitHub**
    - Go to [GitHub.com/new](https://github.com/new).
    - Name it `interactive-resume`.
    - Make it **Public**.
    - Click **Create repository**.

2.  **Push Your Code**
    Run these commands in your terminal (I can run them for you if you provide the repository URL):
    ```bash
    git remote add origin https://github.com/YOUR_USERNAME/interactive-resume.git
    git branch -M main
    git push -u origin main
    ```

3.  **Connect to Vercel**
    - Go to [vercel.com](https://vercel.com) and sign up with GitHub.
    - Click **"Add New..."** -> **"Project"**.
    - Select your `interactive-resume` repository.
    - Click **Deploy**.
    - **Done!** You will get a live URL (e.g., `https://brian-resume.vercel.app`).

## Option 2: Manual Drag-and-Drop (Netlify Drop)
If you don't want to use GitHub right now:
1.  Run `npm run build` (I have already run this).
2.  Locate the `dist` folder in `c:\Users\Wangs\Antigravity\Lab\resume\dist`.
3.  Go to [app.netlify.com/drop](https://app.netlify.com/drop).
4.  Drag and drop the `dist` folder onto the page.
5.  **Done!** required.
