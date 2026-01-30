'use client';
import { useState, useRef } from 'react';
import { signIn } from 'next-auth/react';
import { motion, AnimatePresence } from 'framer-motion';
import siteConfig from '@/config/metadata';
import { FiLoader } from "react-icons/fi";
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

export default function SignInWithCredentials() {
    const [email, setEmail] = useState('');
    const [code, setCode] = useState('');
    const [isCodeSent, setIsCodeSent] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const tokenRef = useRef<HTMLInputElement | null>(null);

    const router = useRouter();

    async function sendVerificationEmail() {
        setError(null);
        if (!email) {
            setError('Please enter your email first');
            return;
        }
        try {
            setLoading(true);
            const res = await fetch('/api/auth/send-verification-mail', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email }),
            });
            if (!res.ok) {
                const data = await res.json().catch(() => ({}));
                throw new Error(data?.message || 'Failed to send verification email');
            }

            toast.info('Verification email sent! Please check your inbox.');
            setIsCodeSent(true);
            setTimeout(() => tokenRef.current?.focus(), 200);
        } catch (err: any) {
            const errorMessage = err?.message || 'Unable to send verification email';
            setError(errorMessage);
            toast.error(errorMessage);
        } finally {
            setLoading(false);
        }
    }

    async function handleSignIn() {
        setError(null);
        if (!email) return setError('Email is required');
        if (!code) return setError('Please enter the verification code');

        setLoading(true);
        try {
            const res = await signIn('credentials', {
                redirect: false,
                email,
                code,
            } as any);
            console.log("Signin response: ", res)
            if (res && (res as any).error) {
                const errorMessage = (res as any).error || 'Sign in failed';
                setError(errorMessage);
                toast.error(errorMessage);
                setLoading(false);
            } else if (res?.ok) {
                toast.success('Signed in successfully!');
                window.location.href = '/progress';
            } else {
                const errorMessage = 'Sign in failed. Please try again.';
                setError(errorMessage);
                toast.error(errorMessage);
                setLoading(false);
            }
        } catch (err: any) {
            const errorMessage = err?.message || 'Sign in error';
            setError(errorMessage);
            toast.error(errorMessage);
            setLoading(false);
        }
    }

    return (
        <div className="space-y-4 max-w-md w-full">
            <div>
                <label htmlFor="email" className="block mb-2 text-sm" style={{ color: 'var(--text-orange)' }}>Email</label>
                <input
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 bg-black/50 rounded-lg focus:outline-none focus:ring-2 transition-all"
                    style={{ 
                      borderWidth: '1px', 
                      borderStyle: 'solid', 
                      borderColor: 'rgba(251, 146, 60, 0.3)', 
                      color: 'var(--text-orange)'
                    }}
                    onFocus={(e) => e.currentTarget.style.boxShadow = '0 0 0 2px var(--brand-primary)'}
                    onBlur={(e) => e.currentTarget.style.boxShadow = 'none'}
                />
            </div>

            {/* Sliding token input */}
            <AnimatePresence initial={false}>
                {isCodeSent && (
                    <motion.div
                        key="token"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.28 }}
                        style={{ overflow: 'hidden' }}
                    >
                        <label htmlFor="token" className="block mb-2 text-sm" style={{ color: 'var(--text-orange)' }}>Enter the token sent on {email}</label>
                        <input
                            id="token"
                            ref={tokenRef}
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
                            type="text"
                            placeholder={`Enter verification code sent to ${email}`}
                            className="w-full px-4 py-3 bg-black/50 rounded-lg focus:outline-none focus:ring-2 transition-all"
                            style={{ 
                              borderWidth: '1px', 
                              borderStyle: 'solid', 
                              borderColor: 'rgba(251, 146, 60, 0.3)', 
                              color: 'var(--text-orange)'
                            }}
                            onFocus={(e) => e.currentTarget.style.boxShadow = '0 0 0 2px var(--brand-primary)'}
                            onBlur={(e) => e.currentTarget.style.boxShadow = 'none'}
                        />
                    </motion.div>
                )}
            </AnimatePresence>

            {error && <div className="text-sm text-red-500">{error}</div>}

            <div>
                {!isCodeSent ? (
                    <button
                        onClick={sendVerificationEmail}
                        disabled={loading}
                        className="cursor-pointer w-full py-3 bg-linear-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-black rounded-lg font-medium transition-colors disabled:opacity-60"
                    >
                        {loading ? <span className='flex space-x-2 justify-center'>Sending <FiLoader className='animate-spin' style={{ color: 'var(--brand-primary)' }} /></span>: 'Send verification email'}
                    </button>
                ) : (
                    <button
                        onClick={handleSignIn}
                        disabled={loading}
                        className="cursor-pointer w-full py-3 bg-linear-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-black rounded-lg font-medium transition-colors disabled:opacity-60"
                    >
                        {loading ? 'Signing in…' : `Login to ${siteConfig.name}`}
                    </button>
                )}
            </div>
        </div>
    );
}