'use client';

import React, { useState } from 'react';
import { usePosterStore } from '@/store/posterStore';
import { Moon, Sun, Trash2 } from 'lucide-react';

export function Settings() {
    const { theme, setTheme, savedPosters } = usePosterStore();
    const [confirmReset, setConfirmReset] = useState(false);

    return (
        <div className="p-4 sm:p-8 w-full max-w-2xl mx-auto">
            <h2 className="font-serif-display text-3xl sm:text-4xl font-[350] text-[var(--foreground)] tracking-tight mb-6 sm:mb-8">Settings</h2>

            <div className="space-y-8">
                {/* Theme Section */}
                <section className="space-y-4 pb-8 border-b border-[var(--sidebar-border)]">
                    <h3 className="text-xl font-semibold text-[var(--foreground)]">Appearance</h3>
                    <div className="flex gap-3 sm:gap-4">
                        <button
                            type="button"
                            onClick={() => setTheme('light')}
                            className={`flex flex-col items-center gap-2 p-4 rounded-xl border transition-all flex-1 sm:flex-none sm:w-32 cursor-pointer ${theme === 'light' ? 'border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)]' : 'border-[var(--card-border)] bg-[var(--card)] hover:bg-[var(--sidebar-bg)] text-[var(--muted-foreground)]'}`}
                        >
                            <Sun size={24} />
                            <span className="text-xs font-medium">Light</span>
                        </button>
                        <button
                            type="button"
                            onClick={() => setTheme('dark')}
                            className={`flex flex-col items-center gap-2 p-4 rounded-xl border transition-all flex-1 sm:flex-none sm:w-32 cursor-pointer ${theme === 'dark' ? 'border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)]' : 'border-[var(--card-border)] bg-[var(--card)] hover:bg-[var(--sidebar-bg)] text-[var(--muted-foreground)]'}`}
                        >
                            <Moon size={24} />
                            <span className="text-xs font-medium">Dark</span>
                        </button>
                    </div>
                </section>

                {/* Data Section */}
                <section className="space-y-4">
                    <h3 className="text-xl font-semibold text-[var(--foreground)]">Data Management</h3>
                    <div className="p-4 bg-[var(--card)] border border-[var(--card-border)] rounded-xl flex flex-col gap-4">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div>
                                <h4 className="font-medium text-[var(--foreground)]">Reset Application</h4>
                                <p className="text-sm text-[var(--muted)]">
                                    Clear all local preferences and {savedPosters.length} saved {savedPosters.length === 1 ? 'poster' : 'posters'}.
                                </p>
                            </div>
                            {!confirmReset && (
                                <button
                                    type="button"
                                    onClick={() => setConfirmReset(true)}
                                    className="text-red-500 hover:bg-red-500/10 px-4 py-2 rounded-lg transition-colors flex items-center gap-2 cursor-pointer self-start sm:self-auto text-sm font-medium border border-red-500/25"
                                >
                                    <Trash2 size={16} />
                                    Reset Data
                                </button>
                            )}
                        </div>

                        {confirmReset && (
                            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/25 flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fade-in">
                                <span className="text-xs text-[var(--foreground)] font-medium">
                                    This permanently removes {savedPosters.length} saved {savedPosters.length === 1 ? 'poster' : 'posters'} from this browser.
                                </span>
                                <div className="flex items-center gap-2 shrink-0">
                                    <button
                                        type="button"
                                        onClick={() => setConfirmReset(false)}
                                        className="btn py-1.5 px-3 text-xs"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            localStorage.clear();
                                            window.location.reload();
                                        }}
                                        className="px-3 py-1.5 rounded-lg bg-red-500 hover:bg-red-600 text-white text-xs font-semibold transition-colors cursor-pointer"
                                    >
                                        Confirm Reset
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </section>
            </div>
        </div>
    );
}
