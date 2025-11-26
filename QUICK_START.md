# 🚀 Quick Start Guide

## Get Your Website Running in 5 Minutes!

### Step 1: Install Dependencies (2 minutes)

Open PowerShell in the project folder and run:

```powershell
npm install
```

This will install all the required packages.

### Step 2: Set Up Email Service (1 minute)

1. Create a file called `.env.local` in the project root
2. Add these lines:

```env
RESEND_API_KEY=your_resend_api_key_here
NEXT_PUBLIC_CLINIC_EMAIL=clinic@example.com
```

**Getting a Resend API Key:**
- Go to https://resend.com/
- Sign up for free (no credit card required)
- Get your API key from the dashboard
- Paste it into `.env.local`

### Step 3: Run the Website (30 seconds)

```powershell
npm run dev
```

Open your browser to: **http://localhost:3000**

That's it! Your website is running! 🎉

---

## What's Included?

✅ **Professional Design**: Blue and white color scheme  
✅ **Responsive**: Works on all devices  
✅ **Appointment Form**: With email notifications  
✅ **Services Section**: With pricing packages  
✅ **Testimonials**: With customer reviews  
✅ **Google Maps**: Showing your clinic location  
✅ **Sticky Contact Bar**: Always visible at bottom  
✅ **Images**: Pre-loaded from your photo folders  

---

## Customization Guide

### Update Contact Information

**Phone Number**: Edit these files:
- `components/TopBar.tsx`
- `components/StickyBar.tsx`
- `components/Footer.tsx`

Search for `0720.123.123` and replace with your real number.

**Email Address**: Update `NEXT_PUBLIC_CLINIC_EMAIL` in `.env.local`

**Social Media Links**: Edit `components/TopBar.tsx` and `components/Footer.tsx`

### Update Services & Pricing

Edit `components/Services.tsx` to change:
- Service names and descriptions
- Prices
- Package details

### Update Testimonials

Edit `components/Testimonials.tsx` to change:
- Customer names
- Reviews
- Pet names

---

## Deploy to Internet (GitHub + Vercel)

### A. Push to GitHub

```powershell
# Initialize git (if not done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit"

# Create repo on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/your-repo-name.git
git push -u origin main
```

### B. Deploy to Vercel

1. Go to https://vercel.com/
2. Sign up with GitHub
3. Click "Import Project"
4. Select your repository
5. Add environment variables:
   - `RESEND_API_KEY`
   - `NEXT_PUBLIC_CLINIC_EMAIL`
6. Click "Deploy"

**Done! Your website is live!** 🌐

Full deployment guide: `docs/DEPLOYMENT.md`

---

## Testing Checklist

Before going live, test these:

- [ ] All navigation links scroll to correct sections
- [ ] Form submission sends email
- [ ] Phone numbers are clickable
- [ ] Map shows correct location
- [ ] Website looks good on mobile
- [ ] All images load properly

---

## Need Help?

📖 **Full Documentation**: See `README.md`  
📋 **Requirements**: See `docs/PRD.md`  
🚀 **Deployment**: See `docs/DEPLOYMENT.md`  
📊 **Project Status**: See `docs/status.md`

---

## Project Structure

```
landing-page/
├── app/              # Next.js app files
├── components/       # React components
├── public/           # Images and static files
├── docs/             # Documentation
└── README.md         # Main documentation
```

---

## Common Issues

**Problem**: npm install fails  
**Solution**: Make sure you have Node.js 18+ installed

**Problem**: Form doesn't send emails  
**Solution**: Check your Resend API key in `.env.local`

**Problem**: Images don't show  
**Solution**: Check that images are in `public/` folder

**Problem**: Port 3000 is busy  
**Solution**: Run `npm run dev -- -p 3001` to use a different port

---

## What's Next?

1. ✅ Get the website running locally
2. ✅ Test all features
3. ✅ Customize content
4. ✅ Get a Resend account
5. ✅ Push to GitHub
6. ✅ Deploy to Vercel
7. ✅ (Optional) Add custom domain

---

**Ready to start? Run `npm install` now!** 💪

