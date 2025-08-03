'use client';

import { useUser } from '@clerk/nextjs';
import { useState } from 'react';

interface TierUpgradeButtonProps {
  currentTier: string;
}

const tiers = ['free', 'silver', 'gold', 'platinum'] as const;

export default function TierUpgradeButton({ currentTier }: TierUpgradeButtonProps) {
  const { user } = useUser();
  const [isUpgrading, setIsUpgrading] = useState(false);

  const handleUpgrade = async () => {
    if (!user) return;

    setIsUpgrading(true);
    try {
      const currentIndex = tiers.indexOf(currentTier as typeof tiers[number]);
      const nextTier = tiers[Math.min(currentIndex + 1, tiers.length - 1)];
      
      await user.update({
        unsafeMetadata: {
          ...user.unsafeMetadata,
          tier: nextTier,
        },
      });

      window.location.reload();
    } catch (error) {
      console.error('Failed to upgrade tier:', error);
    } finally {
      setIsUpgrading(false);
    }
  };

  const isMaxTier = currentTier === 'platinum';

  if (isMaxTier) {
    return (
      <div className="bg-purple-100 text-purple-800 px-4 py-2 rounded-lg">
        <span className="text-sm font-medium">🎉 Platinum Member</span>
      </div>
    );
  }

  return (
    <button
      onClick={handleUpgrade}
      disabled={isUpgrading}
      className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-2 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {isUpgrading ? (
        <div className="flex items-center">
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
          Upgrading...
        </div>
      ) : (
        `Upgrade to ${getNextTier(currentTier)}`
      )}
    </button>
  );
}

function getNextTier(currentTier: string): string {
  const currentIndex = tiers.indexOf(currentTier as typeof tiers[number]);
  const nextTier = tiers[Math.min(currentIndex + 1, tiers.length - 1)];
  return nextTier.charAt(0).toUpperCase() + nextTier.slice(1);
} 