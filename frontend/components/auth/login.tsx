// "use client";

import SignInForm from "./SignInForm";
import GoogleSignInButton from "./GoogleSignIn";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--background)' }}>
      <div className="w-full max-w-md p-8">
        <div className="rounded-2xl border p-8" style={{ 
          background: 'var(--surface)', 
          borderColor: 'var(--border)' 
        }}>
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
              Welcome Back
            </h1>
            <p style={{ color: 'var(--text-secondary)' }}>
              Sign in to Notice-to-Action
            </p>
          </div>

          <div className="space-y-4">
            <SignInForm />

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t" style={{ borderColor: 'var(--border)' }}></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2" style={{ 
                  background: 'var(--surface)', 
                  color: 'var(--text-tertiary)' 
                }}>
                  OR
                </span>
              </div>
            </div>

            <GoogleSignInButton />
          </div>
        </div>
      </div>
    </div>
  );
}