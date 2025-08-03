'use client';

import { useUser, SignIn, SignUp } from '@clerk/nextjs';
import { useState } from 'react';
import Link from 'next/link';
import SignOutButton from '@/components/SignOutButton';

export default function Home() {
  const { user, isLoaded } = useUser();
  const [showSignIn, setShowSignIn] = useState(true);

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <div className="max-w-md w-full mx-auto p-8">
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Welcome to Tier Event Showcase
            </h1>
            <p className="text-gray-600 mb-6">
              Hi {user.firstName || user.emailAddresses[0]?.emailAddress}! 
              You&apos;re all set to explore exclusive events based on your tier.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/events"
                className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 font-medium"
              >
                View Events
              </Link>
              <SignOutButton />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Tier Event Showcase
            </h1>
            <p className="text-gray-600">
              Sign in to explore exclusive events based on your membership tier
            </p>
          </div>

          <div className="mb-6">
            <div className="flex border-b border-gray-200">
              <button
                onClick={() => setShowSignIn(true)}
                className={`flex-1 py-2 px-4 text-sm font-medium ${
                  showSignIn
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Sign In
              </button>
              <button
                onClick={() => setShowSignIn(false)}
                className={`flex-1 py-2 px-4 text-sm font-medium ${
                  !showSignIn
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Sign Up
              </button>
            </div>
          </div>

          <div className="min-h-[400px]">
            {showSignIn ? <SignIn /> : <SignUp />}
          </div>
        </div>
      </div>
    </div>
  );
}
