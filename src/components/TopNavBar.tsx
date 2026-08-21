'use client';

import React from 'react';
import { useAuth } from '../lib/firebase/auth';

export default function TopNavBar() {
    const { user, loading, signInWithGoogle, signOutUser } = useAuth();

    return (
        <header className="glass-panel w-full top-0 sticky z-50 shadow-sm border-b border-outline-variant/30 transition-all duration-300">
            <div className="flex justify-between items-center w-full px-margin-desktop max-w-container-max mx-auto h-16">
                <div className="flex items-center gap-8">
                    <a className="font-headline-md text-headline-md font-extrabold bg-gradient-to-r from-primary to-info-sky text-gradient tracking-tight" href="#">SAHAY AI</a>
                    <nav className="hidden md:flex gap-6 items-center">
                        <a className="text-primary font-bold border-b-2 border-primary pb-1 font-label-md text-label-md transition-colors" href="#">Schemes</a>
                        <a className="text-on-surface-variant font-medium hover:text-primary transition-colors duration-200 font-label-md text-label-md" href="#">Eligibility</a>
                        <a className="text-on-surface-variant font-medium hover:text-primary transition-colors duration-200 font-label-md text-label-md" href="#">My Applications</a>
                        <a className="text-on-surface-variant font-medium hover:text-primary transition-colors duration-200 font-label-md text-label-md" href="#">About</a>
                    </nav>
                </div>
                <div className="flex items-center gap-4">
                    {!loading && user ? (
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                                {user.photoURL && (
                                    <img src={user.photoURL} alt="Profile" className="w-9 h-9 rounded-full border-2 border-primary/20 shadow-sm" />
                                )}
                                <span className="font-label-md text-label-md text-on-surface font-semibold hidden md:inline">{user.displayName}</span>
                            </div>
                            <button
                                onClick={signOutUser}
                                className="bg-surface-container-high text-on-surface px-5 py-2 rounded-xl font-label-sm text-label-sm font-bold hover:bg-surface-container-highest transition-all shadow-sm active:scale-95"
                            >
                                Sign Out
                            </button>
                        </div>
                    ) : (
                        <button
                            onClick={signInWithGoogle}
                            className="bg-gradient-to-r from-primary to-info-sky text-on-primary px-6 py-2.5 rounded-xl font-label-md text-label-md font-bold shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30 active:scale-95 transition-all"
                        >
                            Sign In
                        </button>
                    )}
                </div>
            </div>
        </header>
    );
}
