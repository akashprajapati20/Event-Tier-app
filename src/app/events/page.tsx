'use client';

import { useUser } from '@clerk/nextjs';
import { useEffect, useState } from 'react';
import { supabase, type Event } from '@/lib/supabase';
import EventCard from '@/components/EventCard';
import LoadingSpinner from '@/components/LoadingSpinner';
import TierUpgradeButton from '@/components/TierUpgradeButton';
import SignOutButton from '@/components/SignOutButton';

const tierOrder = ['free', 'silver', 'gold', 'platinum'] as const;
function getTierColor(tier: string): string {
  switch (tier) {
    case 'free':
      return 'bg-gray-100 text-gray-800';
    case 'silver':
      return 'bg-gray-200 text-gray-800';
    case 'gold':
      return 'bg-yellow-100 text-yellow-800';
    case 'platinum':
      return 'bg-purple-100 text-purple-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
} 
export default function EventsPage() {
  const { user, isLoaded } = useUser();
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isLoaded || !user) return;

    const fetchEvents = async () => {
      try {
        setLoading(true);
        const userTier = (user.unsafeMetadata?.tier as string) || 'free';
        const userTierIndex = tierOrder.indexOf(userTier as typeof tierOrder[number]);
        
        // Get all tiers up to and including user's tier
        const allowedTiers = tierOrder.slice(0, userTierIndex + 1);
        
        const { data, error } = await supabase
          .from('events')
          .select('*')
          .in('tier', allowedTiers)
          .order('event_date', { ascending: true });

        if (error) throw error;
        setEvents(data || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch events');
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, [user, isLoaded]);

  if (!isLoaded) {
    return <LoadingSpinner />;
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Please sign in to view events</h1>
          <p className="text-gray-600">You need to be authenticated to access this page.</p>
        </div>
      </div>
    );
  }

  const userTier = (user.unsafeMetadata?.tier as string) || 'free';

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Event Showcase
              </h1>
              <p className="text-gray-600">
                Welcome back, {user.firstName || user.emailAddresses[0]?.emailAddress}!
              </p>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-sm text-gray-500">Your tier:</span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTierColor(userTier)}`}>
                  {userTier.charAt(0).toUpperCase() + userTier.slice(1)}
                </span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <TierUpgradeButton currentTier={userTier} />
              <SignOutButton />
            </div>
          </div>
        </div>

       
        {loading && <LoadingSpinner />}

        
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-800">{error}</p>
          </div>
        )}

        
        {!loading && !error && (
          <>
            {events.length === 0 ? (
              <div className="text-center py-12">
                <h3 className="text-lg font-medium text-gray-900 mb-2">No events available</h3>
                <p className="text-gray-600">There are no events available for your tier at the moment.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {events.map((event) => (
                  <EventCard key={event.id} event={event} userTier={userTier} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

