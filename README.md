# Wedding Invitation Website 💒

A beautiful, modern wedding invitation website built with Next.js 14, Framer Motion, and Tailwind CSS. Features a warm floral design theme with elegant animations.

## ✨ Features

- **Hero Section**: Animated landing with couple names and wedding date
- **Save The Date**: Live countdown timer with "Add to Calendar" functionality
- **Our Story**: Interactive timeline of relationship milestones
- **Photo Gallery**: Masonry grid layout with lightbox viewer
- **Wedding Schedule**: Detailed timeline of wedding day events
- **Venue Information**: Location details with map integration
- **RSVP Form**: Full-featured form with email notifications
- **Responsive Design**: Mobile-first, works beautifully on all devices
- **Smooth Animations**: Powered by Framer Motion for delightful interactions
- **Floral Theme**: Custom color palette with warm, romantic aesthetics

## 🎨 Design

**Color Palette:**
- Blush Pink: #FFB6C1, #FFC0CB
- Sage Green: #B2C9AB, #8FA88E
- Gold/Champagne: #D4AF37, #F0E68C
- Cream/Ivory: #FFFAF0, #FFF8DC
- Deep Charcoal: #2C3E50

**Typography:**
- Headings: Playfair Display (serif)
- Body: Montserrat (sans-serif)

## 🚀 Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm or yarn package manager
- A [Resend](https://resend.com) account for email notifications (free tier available)

### Installation

1. Clone the repository:
\`\`\`bash
git clone <your-repo-url>
cd nikhil-invitation
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Set up environment variables:
\`\`\`bash
cp .env.local.example .env.local
\`\`\`

4. Edit `.env.local` with your credentials:
\`\`\`env
RESEND_API_KEY=your_resend_api_key
RECIPIENT_EMAIL=your_email@example.com
\`\`\`

5. Run the development server:
\`\`\`bash
npm run dev
\`\`\`

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📝 Customization

### Update Wedding Details

Edit the following files to customize your wedding information:

1. **Couple Names**: 
   - `components/Hero.tsx` - Update names in the Hero section
   - `components/Footer.tsx` - Update names in footer
   - `app/layout.tsx` - Update metadata title

2. **Wedding Date**:
   - `components/Hero.tsx` - Update date and location
   - `components/SaveTheDate.tsx` - Update `weddingDate` variable
   - `components/Footer.tsx` - Update date display

3. **Our Story Timeline**:
   - `components/OurStory.tsx` - Edit the `milestones` array

4. **Schedule Events**:
   - `components/Schedule.tsx` - Edit the `events` array

5. **Venue Information**:
   - `components/Venue.tsx` - Update venue name, address, and hotel information

### Add Your Photos

1. Place your wedding photos in `public/images/`
2. Update photo paths in `components/Gallery.tsx`
3. Consider using optimized images (WebP format recommended)

### Email Configuration

The website uses [Resend](https://resend.com) for email notifications:

1. Sign up for a free Resend account
2. Verify your domain (or use the provided sandbox domain for testing)
3. Add your API key to `.env.local`
4. Update the `from` email in `lib/email.ts` to your verified domain

## 🏗️ Project Structure

\`\`\`
nikhil-invitation/
├── app/
│   ├── api/rsvp/         # RSVP email API endpoint
│   ├── layout.tsx        # Root layout with fonts
│   ├── page.tsx          # Main page with all sections
│   └── globals.css       # Global styles and Tailwind config
├── components/
│   ├── Hero.tsx          # Landing section
│   ├── SaveTheDate.tsx   # Countdown timer
│   ├── OurStory.tsx      # Relationship timeline
│   ├── Gallery.tsx       # Photo gallery
│   ├── Schedule.tsx      # Wedding day schedule
│   ├── Venue.tsx         # Location information
│   ├── RSVP.tsx          # RSVP form
│   ├── Footer.tsx        # Footer with navigation
│   └── FloralDecoration.tsx # Reusable floral SVG elements
├── lib/
│   └── email.ts          # Email sending logic
└── public/
    └── images/           # Wedding photos
\`\`\`

## 🛠️ Built With

- [Next.js 14](https://nextjs.org/) - React framework with App Router
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first styling
- [Framer Motion](https://www.framer.com/motion/) - Animation library
- [React Hook Form](https://react-hook-form.com/) - Form validation
- [Resend](https://resend.com/) - Email delivery

## 📱 Mobile Responsive

The website is fully responsive and optimized for:
- Mobile phones (320px+)
- Tablets (768px+)
- Desktops (1024px+)
- Large screens (1280px+)

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy!

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Deploy to Netlify

1. Push your code to GitHub
2. Connect to [Netlify](https://netlify.com)
3. Add environment variables
4. Deploy!

## 📄 License

This project is open source and available for personal use.

## 💖 Credits

Created with love for Nikhil & Partner's wedding celebration.

---

**Need help?** Contact wedding@example.com
