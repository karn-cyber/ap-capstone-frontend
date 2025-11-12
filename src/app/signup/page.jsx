'use client';

import { useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import SignupForm from '@/components/SignupForm';

export default function SignupPage() {
  const { user, isHydrated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // If user is already logged in, redirect to home
    if (isHydrated && user) {
      router.push('/');
    }
  }, [user, isHydrated, router]);

  // Don't render anything until hydrated
  if (!isHydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
        </div>
      </div>
    );
  }

  // Don't render the signup form if user is already logged in
  if (user) {
    return null;
  }

  return <SignupForm />;
}
