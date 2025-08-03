# Tier-Based Event Showcase

A responsive and elegant web application that allows logged-in users to view a list of show events based on their user tier (Free, Silver, Gold, Platinum). Users can only see events available to their tier or any lower tier.

## 🚀 Features

- **Authentication**: Secure login/signup using Clerk.dev
- **Tier-Based Access**: Users see events based on their membership tier
- **Responsive Design**: Clean, mobile-friendly UI with Tailwind CSS
- **Real-time Tier Updates**: Simulate tier upgrades to see different events
- **Loading States**: Smooth user experience with loading indicators
- **Error Handling**: Comprehensive error handling and user feedback

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 (App Router)
- **Authentication**: Clerk.dev
- **Database**: Supabase (PostgreSQL)
- **Styling**: Tailwind CSS
- **TypeScript**: Full type safety

## 📋 Requirements Met

### ✅ Authentication
- ✅ Integrated Clerk.dev for login and signup functionality
- ✅ Restricted event listing page to authenticated users
- ✅ Store user tier in Clerk metadata (tier: "silver")

### ✅ Event Data (Supabase)
- ✅ Created events table with required schema
- ✅ Seeded with 8 events (2 per tier)
- ✅ Proper indexing for performance

### ✅ Tier-Based Filtering
- ✅ Fetch events from Supabase
- ✅ Show only events matching user's tier or below
- ✅ Gold users see Free, Silver, and Gold events (not Platinum)

### ✅ Frontend UI
- ✅ Clean, responsive design with Tailwind CSS
- ✅ Grid/card format for events
- ✅ Color-coded tier badges
- ✅ Event images with placeholders

### ✅ Bonus Features
- ✅ Loading states and error handling
- ✅ Upgrade prompts for locked events
- ✅ Tier upgrade simulation
- ✅ Row-Level Security (RLS) implementation

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Clerk.dev account
- Supabase account

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd tier-event-showcase
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Setup

Copy the environment template and fill in your credentials:

```bash
cp .env.local.example .env.local
```

Fill in your environment variables:

```env
# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key_here
CLERK_SECRET_KEY=your_clerk_secret_key_here

# Supabase Database
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key_here
```

### 4. Database Setup

1. Create a new Supabase project
2. Run the SQL script in your Supabase SQL editor:

```sql
-- Copy and paste the contents of supabase-setup.sql
```

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## 👥 Demo User Credentials

### Free Tier User
- **Email**: free@demo.com
- **Password**: demo123
- **Tier**: free
- **Access**: Free events only

### Silver Tier User
- **Email**: silver@demo.com
- **Password**: demo123
- **Tier**: silver
- **Access**: Free + Silver events

### Gold Tier User
- **Email**: gold@demo.com
- **Password**: demo123
- **Tier**: gold
- **Access**: Free + Silver + Gold events

### Platinum Tier User
- **Email**: platinum@demo.com
- **Password**: demo123
- **Tier**: platinum
- **Access**: All events

## 🎯 How to Use

1. **Sign Up/Login**: Use the demo credentials above or create your own account
2. **View Events**: Browse events available to your tier
3. **Upgrade Tier**: Click the "Upgrade" button to simulate tier upgrades
4. **Explore**: See how different tiers unlock different events

## 🏗️ Project Structure

```
tier-event-showcase/
├── src/
│   ├── app/
│   │   ├── events/          # Protected events page
│   │   ├── layout.tsx       # Root layout with Clerk provider
│   │   └── page.tsx         # Landing page with auth
│   ├── components/
│   │   ├── EventCard.tsx    # Individual event display
│   │   ├── LoadingSpinner.tsx
│   │   └── TierUpgradeButton.tsx
│   ├── lib/
│   │   └── supabase.ts      # Supabase client config
│   └── middleware.ts        # Clerk auth middleware
├── supabase-setup.sql       # Database schema and seed data
└── .env.local.example       # Environment variables template
```

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Environment Variables for Production

Make sure to set these in your Vercel dashboard:

- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
- `CLERK_SECRET_KEY`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

## 🔒 Security Features

- **Row-Level Security (RLS)**: Database-level access control
- **Authentication Middleware**: Protected routes
- **Tier Validation**: Server-side tier checking
- **Secure Metadata**: User tiers stored securely in Clerk

## 🎨 UI/UX Features

- **Responsive Design**: Works on all device sizes
- **Loading States**: Smooth transitions and feedback
- **Error Handling**: User-friendly error messages
- **Tier Indicators**: Clear visual hierarchy
- **Upgrade Prompts**: Encouraging upgrade messaging

## 🔧 Development

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

### Database Schema

```sql
events table:
- id: UUID (Primary Key)
- title: TEXT
- description: TEXT
- event_date: TIMESTAMP
- image_url: TEXT
- tier: ENUM ('free', 'silver', 'gold', 'platinum')
- created_at: TIMESTAMP
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

If you encounter any issues:

1. Check the environment variables are set correctly
2. Ensure the database is properly seeded
3. Verify Clerk and Supabase configurations
4. Check the browser console for errors

## 🎉 Acknowledgments

- Clerk.dev for authentication
- Supabase for database
- Next.js team for the framework
- Tailwind CSS for styling
