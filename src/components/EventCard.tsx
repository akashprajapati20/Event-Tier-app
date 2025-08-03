import { type Event } from '@/lib/supabase';
import Image from 'next/image';

interface EventCardProps {
  event: Event;
  userTier: string;
}

const tierOrder = ['free', 'silver', 'gold', 'platinum'] as const;

export default function EventCard({ event, userTier }: EventCardProps) {
  const userTierIndex = tierOrder.indexOf(userTier as typeof tierOrder[number]);
  const eventTierIndex = tierOrder.indexOf(event.tier);
  const canAccess = eventTierIndex <= userTierIndex;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getTierColor = (tier: string) => {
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
  };

  if (!canAccess) {
    return (
      <div className="bg-white rounded-lg shadow-md overflow-hidden border-2 border-dashed border-gray-300">
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTierColor(event.tier)}`}>
              {event.tier.charAt(0).toUpperCase() + event.tier.slice(1)}
            </span>
            <span className="text-xs text-gray-500">🔒 Locked</span>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">{event.title}</h3>
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">{event.description}</p>
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-4 rounded-lg">
            <p className="text-sm text-purple-800 font-medium mb-2">
              🔒 Upgrade to {event.tier.charAt(0).toUpperCase() + event.tier.slice(1)} to access this event
            </p>
            <p className="text-xs text-purple-600">
              This exclusive event is only available to {event.tier} tier members and above.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-200">
      <div className="aspect-w-16 aspect-h-9 bg-gray-200">
        <Image
          src={event.image_url || 'https://via.placeholder.com/400x225?text=Event+Image'}
          alt={event.title}
          width={400}
          height={225}
          className="w-full h-48 object-cover"
        />
      </div>
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTierColor(event.tier)}`}>
            {event.tier.charAt(0).toUpperCase() + event.tier.slice(1)}
          </span>
          <span className="text-xs text-green-600">✅ Available</span>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{event.title}</h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">{event.description}</p>
        <div className="flex items-center text-sm text-gray-500">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          {formatDate(event.event_date)}
        </div>
        <button className="mt-4 w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors duration-200 font-medium">
          View Details
        </button>
      </div>
    </div>
  );
} 