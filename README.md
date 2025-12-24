# A. Raghul - Portfolio Website

Modern portfolio website built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- 🚀 Built with Next.js 14 (App Router)
- 💎 TypeScript for type safety
- 🎨 Tailwind CSS for styling
- 📱 Fully responsive design
- 🔥 Ready for Supabase integration
- ⚡ Optimized for performance

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Copy `.env.local.example` to `.env.local` and add your Supabase credentials:

```bash
cp .env.local.example .env.local
```

Then edit `.env.local` with your Supabase project details.

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deploy to Vercel

### Quick Deploy

1. Push this code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your GitHub repository
5. Add environment variables (Supabase URL and Key)
6. Click "Deploy"

Your site will be live at: `https://your-project-name.vercel.app`

### Custom Domain (Optional)

After deployment, you can add a custom domain in Vercel settings.

## Supabase Setup (Optional)

If you want to add a contact form that saves to a database:

1. Create a free account at [supabase.com](https://supabase.com)
2. Create a new project
3. Create a `contacts` table:

```sql
create table contacts (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  email text not null,
  message text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);
```

4. Add your Supabase URL and Anon Key to `.env.local`

## Customization

- Edit `app/page.tsx` to update your projects, skills, and experience
- Update `app/layout.tsx` to change site metadata
- Modify `tailwind.config.js` to customize colors
- Add your LinkedIn and GitHub URLs in the footer

## Tech Stack

- **Framework:** Next.js 14
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Backend (optional):** Supabase
- **Deployment:** Vercel

## Contact

- **Email:** raghulwiz46@gmail.com
- **Phone:** +91-7904029722
- **Location:** Puducherry, India

---

Built with ❤️ by A. Raghul
