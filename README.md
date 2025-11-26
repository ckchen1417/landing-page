# Family Vet Clinic - Landing Page

A professional, elegant landing page for a family veterinary clinic in București, Romania. Built with Next.js 14, TypeScript, and Tailwind CSS.

## 🌟 Features

- **Modern Design**: Clean, professional blue and white color scheme
- **Responsive Layout**: Fully responsive design that works on all devices
- **Appointment Form**: Integrated form with email notifications via Resend
- **Service Showcase**: Detailed services section with pricing packages
- **Testimonials**: Client reviews with photos
- **Interactive Map**: Google Maps integration showing clinic location
- **Smooth Navigation**: Scroll-to-section navigation
- **Sticky Contact Bar**: Always-visible contact information at bottom
- **SEO Optimized**: Meta tags and structured data for search engines

## 🚀 Quick Start

### Prerequisites

- Node.js 18.x or higher
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd landing-page
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file in the root directory:
```env
RESEND_API_KEY=your_resend_api_key_here
NEXT_PUBLIC_CLINIC_EMAIL=clinic@example.com
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
landing-page/
├── app/
│   ├── api/
│   │   └── send-email/
│   │       └── route.ts         # Resend email API endpoint
│   ├── layout.tsx               # Root layout with metadata
│   ├── page.tsx                 # Main page
│   └── globals.css              # Global styles
├── components/
│   ├── TopBar.tsx               # Top bar with contact info
│   ├── Navigation.tsx           # Main navigation menu
│   ├── Hero.tsx                 # Hero section with form
│   ├── Services.tsx             # Services and pricing
│   ├── Testimonials.tsx         # Client testimonials
│   ├── MapSection.tsx           # Location map
│   ├── Footer.tsx               # Footer
│   └── StickyBar.tsx            # Sticky bottom bar
├── public/
│   ├── clinic/                  # Clinic images
│   └── testimonials/            # Testimonial photos
├── docs/
│   ├── PRD.md                   # Product Requirements Document
│   └── DEPLOYMENT.md            # Deployment guide
└── README.md
```

## 🎨 Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Email Service**: [Resend](https://resend.com/)
- **Deployment**: [Vercel](https://vercel.com/)

## 📧 Setting Up Resend

1. Sign up for a free account at [Resend](https://resend.com/)
2. Get your API key from the dashboard
3. Add the API key to your `.env.local` file
4. (Optional) Verify your custom domain for production use

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com/)
3. Import your GitHub repository
4. Add environment variables in Vercel dashboard:
   - `RESEND_API_KEY`
   - `NEXT_PUBLIC_CLINIC_EMAIL`
5. Deploy!

For detailed deployment instructions, see [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)

## 🔧 Configuration

### Updating Clinic Information

Edit the following files to update clinic details:

- **Contact Info**: `components/TopBar.tsx`, `components/StickyBar.tsx`, `components/Footer.tsx`
- **Services & Pricing**: `components/Services.tsx`
- **Testimonials**: `components/Testimonials.tsx`
- **Location**: `components/MapSection.tsx`

### Customizing Colors

Update the color scheme in `tailwind.config.ts`:

```typescript
colors: {
  primary: {
    // Your custom blue shades
  }
}
```

## 📱 Sections

1. **Top Bar**: Social media links, phone number, address
2. **Navigation**: Smooth scroll menu
3. **Hero**: Main headline with appointment form
4. **Services**: Service cards with descriptions and pricing
5. **Pricing Packages**: Three tiers (Basic, Premium, VIP)
6. **Testimonials**: Client reviews with photos
7. **Map & Contact**: Location map and contact information
8. **Footer**: Additional information and links
9. **Sticky Bar**: Bottom contact bar

## 🛠️ Development

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

### Linting

```bash
npm run lint
```

## 📄 License

This project is proprietary software for Family Vet Clinic.

## 👥 Contact

**Family Vet Clinic**
- 📍 Address: Strada Maria Rosetti 26A, București 020487
- 📞 Phone: 0720.123.123
- 📧 Email: clinic@example.com

## 🤝 Contributing

This is a private project for Family Vet Clinic. If you need to make changes, please contact the development team.

---

**Built with ❤️ for Family Vet Clinic**

