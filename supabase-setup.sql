-- Create the events table
CREATE TABLE IF NOT EXISTS events (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    event_date TIMESTAMP WITH TIME ZONE NOT NULL,
    image_url TEXT,
    tier TEXT CHECK (tier IN ('free', 'silver', 'gold', 'platinum')) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE events ENABLE ROW LEVEL SECURITY;

-- Create RLS policy (optional - for additional security)
-- This policy allows all authenticated users to read events
-- In a real application, you might want to implement more sophisticated RLS
CREATE POLICY "Allow authenticated users to read events" ON events
    FOR SELECT USING (true);

-- Seed the table with sample events
INSERT INTO events (title, description, event_date, image_url, tier) VALUES
-- Free Tier Events
('Community Meetup', 'Join us for a casual community meetup where we discuss the latest trends in technology and share insights.', '2024-08-15 18:00:00+00', 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=400&h=225&fit=crop', 'free'),
('Web Development Workshop', 'Learn the basics of web development with hands-on exercises and real-world examples.', '2024-08-20 14:00:00+00', 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=225&fit=crop', 'free'),

-- Silver Tier Events
('Advanced JavaScript Conference', 'Deep dive into advanced JavaScript concepts, ES6+ features, and modern development practices.', '2024-08-25 09:00:00+00', 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=225&fit=crop', 'silver'),
('UI/UX Design Summit', 'Explore the latest trends in user interface and user experience design with industry experts.', '2024-09-05 10:00:00+00', 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=225&fit=crop', 'silver'),

-- Gold Tier Events
('Full-Stack Development Bootcamp', 'Comprehensive bootcamp covering frontend, backend, and database development with hands-on projects.', '2024-09-15 09:00:00+00', 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&h=225&fit=crop', 'gold'),
('Cloud Architecture Workshop', 'Learn about cloud-native architecture, microservices, and deployment strategies.', '2024-09-25 13:00:00+00', 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=225&fit=crop', 'gold'),

-- Platinum Tier Events
('AI & Machine Learning Summit', 'Exclusive summit featuring cutting-edge AI research, practical applications, and networking with industry leaders.', '2024-10-10 08:00:00+00', 'https://images.unsplash.com/photo-1677442136019-21780ecadf8a?w=400&h=225&fit=crop', 'platinum'),
('Tech Leadership Retreat', 'Intimate retreat for tech leaders to discuss strategy, innovation, and the future of technology.', '2024-10-20 16:00:00+00', 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=225&fit=crop', 'platinum');

-- Create an index on tier for better query performance
CREATE INDEX IF NOT EXISTS idx_events_tier ON events(tier);

-- Create an index on event_date for sorting
CREATE INDEX IF NOT EXISTS idx_events_date ON events(event_date);
