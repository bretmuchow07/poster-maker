'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import React, { useEffect, useState, useRef } from 'react';
import dynamic from 'next/dynamic';
import { Sidebar, type SidebarSection } from './Sidebar';
import { FontLoader } from '@/components/FontLoader';
import { usePosterStore } from '@/store/posterStore';
import { PosterGallery } from '../PosterGallery';
import { Settings } from '../Settings';
import { ThemeToggle } from '@/components/ThemeToggle';
import { PressroomLockupHorizontal, PressroomMark } from '@/components/PressroomBrand';
import { AlbumSearchModal } from './AlbumSearchModal';
import {
    LayoutGrid,
    Settings as SettingsIcon,
    Home,
    Save,
    Undo2,
    Redo2,
    Download,
    Check,
    ChevronDown,
    Printer,
    ShieldCheck,
    Sliders,
    RotateCcw,
    FilePlus2,
    Menu,
    X,
    Image as ImageIcon,
    Music,
    Type,
    Sun,
    Moon,
    Search,
    Loader2,
    AlertCircle
} from 'lucide-react';

const CanvasArea = dynamic(() => import('./CanvasArea').then(m => m.CanvasArea), {
    ssr: false,
    loading: () => (
        <div className="flex-1 flex flex-col items-center justify-center gap-2 text-[var(--text2)]">
            <div className="w-6 h-6 border-2 border-[var(--accent)] border-t-transparent rounded-full animate-spin" />
            <span className="text-xs font-medium">Loading Studio Canvas...</span>
        </div>
    )
});

export default function EditorLayout() {
    const {
        view,
        setView,
        theme,
        setTheme,
        triggerExport,
        savePoster,
        currentPosterId,
        config,
        setConfig,
        updatePrintConfig,
        metadata,
        undo,
        redo,
        canUndo,
        canRedo,
        saveStatus,
        lastSavedTime,
        createNewPoster,
        loadPoster,
        exportStatus,
        exportError,
        lastExportMeta,
        setExportState,
        isSearchModalOpen,
        searchInitialQuery,
        openSearchModal,
        closeSearchModal
    } = usePosterStore();

    const [isExportOpen, setIsExportOpen] = useState(false);
    const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);
    const [mobileSheetSection, setMobileSheetSection] = useState<SidebarSection | null>(null);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const exportMenuRef = useRef<HTMLDivElement>(null);
    const resetMenuRef = useRef<HTMLDivElement>(null);
    const mobileMenuRef = useRef<HTMLDivElement>(null);
    const searchParams = useSearchParams();
    const hasIngestedParams = useRef(false);

    const navigateView = (nextView: 'editor' | 'gallery' | 'settings') => {
        setView(nextView);
        if (nextView !== 'editor') {
            setMobileSheetSection(null);
        }
        if (typeof window !== 'undefined') {
            const url = new URL(window.location.href);
            if (nextView === 'editor') {
                url.searchParams.delete('view');
            } else {
                url.searchParams.set('view', nextView);
            }
            window.history.pushState({ view: nextView }, '', url.toString());
        }
    };

    // Sync initial ?view= and browser Back/Forward navigation
    useEffect(() => {
        const v = searchParams.get('view');
        if (v === 'gallery' || v === 'settings' || v === 'editor') {
            setView(v);
        }
        const handlePopState = () => {
            const params = new URLSearchParams(window.location.search);
            const pv = params.get('view');
            if (pv === 'gallery' || pv === 'settings') {
                setView(pv);
            } else {
                setView('editor');
            }
        };
        window.addEventListener('popstate', handlePopState);
        return () => window.removeEventListener('popstate', handlePopState);
    }, [searchParams, setView]);

    // Ingest deep link parameters (template, artist, album)
    useEffect(() => {
        if (hasIngestedParams.current) return;
        const tpl = searchParams.get('template');
        const artist = searchParams.get('artist');
        const album = searchParams.get('album');

        if (tpl || artist || album) {
            hasIngestedParams.current = true;
            if (tpl && ['modern', 'palette', 'minimal', 'split', 'cosmos'].includes(tpl)) {
                if (tpl === 'cosmos') {
                    setConfig({
                        template: 'cosmos',
                        fontFamily: 'Fraunces',
                        backgroundColor: '#f7f5f3',
                        textColor: '#0d0d0d',
                        albumFontWeight: 300,
                        artistFontWeight: 400,
                    });
                } else {
                    setConfig({ template: tpl as 'modern' | 'palette' | 'minimal' | 'split' | 'cosmos' });
                }
            }
            if (artist || album) {
                usePosterStore.getState().setMetadata({
                    ...(artist ? { artist } : {}),
                    ...(album ? { album } : {})
                });
            }
        }
    }, [searchParams, setConfig]);

    // Global Keyboard Shortcuts (Undo, Redo, Save)
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            const target = e.target as HTMLElement;
            if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
                return;
            }

            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
                e.preventDefault();
                if (e.shiftKey) {
                    redo();
                } else {
                    undo();
                }
            } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
                e.preventDefault();
                redo();
            } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
                e.preventDefault();
                savePoster();
            } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'e') {
                e.preventDefault();
                setIsExportOpen(prev => !prev);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [undo, redo, savePoster]);

    // Close export, reset & mobile popovers on outside click or Escape
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (exportMenuRef.current && !exportMenuRef.current.contains(e.target as Node)) {
                setIsExportOpen(false);
            }
            if (resetMenuRef.current && !resetMenuRef.current.contains(e.target as Node)) {
                setIsResetConfirmOpen(false);
            }
            if (mobileMenuRef.current && !mobileMenuRef.current.contains(e.target as Node)) {
                setIsMobileMenuOpen(false);
            }
        };
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setIsExportOpen(false);
                setIsResetConfirmOpen(false);
                setIsMobileMenuOpen(false);
            }
        };
        if (isExportOpen || isResetConfirmOpen || isMobileMenuOpen) {
            document.addEventListener('mousedown', handleClickOutside);
            window.addEventListener('keydown', handleEscape);
        }
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            window.removeEventListener('keydown', handleEscape);
        };
    }, [isExportOpen, isResetConfirmOpen, isMobileMenuOpen]);

    const renderContent = () => {
        switch (view) {
            case 'gallery':
                return <PosterGallery />;
            case 'settings':
                return <Settings />;
            case 'editor':
            default:
                return <CanvasArea />;
        }
    };

    return (
        <div className="app flex flex-col h-dvh w-full overflow-hidden bg-[var(--bg)] text-[var(--text)]">
            <FontLoader />

            {/* STUDIO TOOLBAR */}
            <header className="toolbar flex items-center justify-between shrink-0">
                {/* Brand & Main Navigation */}
                <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                    <Link
                        href="/"
                        className="flex items-center text-[var(--text)] select-none hover:opacity-80 transition-opacity shrink-0 mr-0.5 sm:mr-1"
                        title="Pressroom — Music Print Studio"
                    >
                        <PressroomMark className="w-7 h-7 sm:hidden" />
                        <PressroomLockupHorizontal className="hidden sm:block h-7 sm:h-8 w-auto" />
                    </Link>

                    <div className="divider hidden lg:block" />

                    <nav className="hidden lg:flex items-center gap-1" aria-label="Views">
                        <Link
                            href="/"
                            className="tbtn"
                            title="Back to Homepage"
                            aria-label="Back to Homepage"
                        >
                            <Home size={16} />
                        </Link>
                        <button
                            onClick={() => navigateView('editor')}
                            className={`px-2.5 h-[34px] rounded-xl text-xs font-medium inline-flex items-center gap-1.5 transition-colors border ${view === 'editor' ? 'bg-[var(--surface2)] border-[var(--border-color)] text-[var(--accent)] font-semibold' : 'border-transparent text-[var(--text2)] hover:bg-[var(--surface2)] hover:text-[var(--text)]'}`}
                            title="Studio Canvas"
                        >
                            <Sliders size={14} />
                            <span>Canvas</span>
                        </button>
                        <button
                            onClick={() => navigateView('gallery')}
                            className={`px-2.5 h-[34px] rounded-xl text-xs font-medium inline-flex items-center gap-1.5 transition-colors border ${view === 'gallery' ? 'bg-[var(--surface2)] border-[var(--border-color)] text-[var(--accent)] font-semibold' : 'border-transparent text-[var(--text2)] hover:bg-[var(--surface2)] hover:text-[var(--text)]'}`}
                            title="Saved Posters"
                        >
                            <LayoutGrid size={14} />
                            <span>Saved</span>
                        </button>
                        <button
                            onClick={() => navigateView('settings')}
                            className={`px-2.5 h-[34px] rounded-xl text-xs font-medium inline-flex items-center gap-1.5 transition-colors border ${view === 'settings' ? 'bg-[var(--surface2)] border-[var(--border-color)] text-[var(--accent)] font-semibold' : 'border-transparent text-[var(--text2)] hover:bg-[var(--surface2)] hover:text-[var(--text)]'}`}
                            title="Preferences & Settings"
                        >
                            <SettingsIcon size={14} />
                            <span>Settings</span>
                        </button>
                        <ThemeToggle size={16} />
                    </nav>

                    {view === 'editor' && (
                        <>
                            <div className="divider hidden sm:block" />

                            {/* History Controls */}
                            <div className="flex items-center gap-0.5 sm:gap-1">
                                <button
                                    onClick={undo}
                                    disabled={!canUndo()}
                                    className="tbtn"
                                    title="Undo (Ctrl+Z)"
                                    aria-label="Undo"
                                >
                                    <Undo2 size={16} />
                                </button>
                                <button
                                    onClick={redo}
                                    disabled={!canRedo()}
                                    className="tbtn"
                                    title="Redo (Ctrl+Y)"
                                    aria-label="Redo"
                                >
                                    <Redo2 size={16} />
                                </button>
                            </div>
                        </>
                    )}
                </div>

                {/* Center Document Title */}
                {view === 'editor' && (
                    <div className="hidden lg:flex items-center gap-2 text-xs text-[var(--text2)] max-w-sm truncate">
                        <span className="font-semibold text-[var(--text)] truncate">
                            {metadata.album || 'Untitled Album'}
                        </span>
                        <span className="opacity-40">•</span>
                        <span className="truncate">{metadata.artist || 'Artist Name'}</span>
                    </div>
                )}

                {/* Actions & Export */}
                <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                    {view === 'editor' && (
                        <>
                            {/* Save Confirmation Badge */}
                            {saveStatus === 'saved' && (
                                <div className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 animate-fade-in">
                                    <Check size={13} />
                                    <span>Saved {lastSavedTime ? `at ${lastSavedTime}` : ''}</span>
                                </div>
                            )}

                            {/* Quick Album Search Trigger */}
                            <button
                                type="button"
                                onClick={() => openSearchModal()}
                                className={`btn px-2.5 sm:px-3 text-xs whitespace-nowrap ${!config.backgroundImage ? 'btn-primary' : ''}`}
                                title="Search any album & auto-fill cover art and tracklist"
                                aria-label="Search Album"
                            >
                                <Search size={14} />
                                <span className="hidden sm:inline">Search Album</span>
                            </button>

                            <div className="relative" ref={resetMenuRef}>
                                <button
                                    onClick={() => {
                                        setIsExportOpen(false);
                                        setIsMobileMenuOpen(false);
                                        setIsResetConfirmOpen(prev => !prev);
                                    }}
                                    className="btn hidden lg:inline-flex"
                                    title="Abandon changes or start a fresh poster"
                                >
                                    <FilePlus2 size={14} />
                                    <span className="hidden sm:inline">Start Fresh</span>
                                </button>

                                {isResetConfirmOpen && (
                                    <div className="fixed inset-x-3 top-14 sm:left-auto sm:right-3 sm:w-72 lg:absolute lg:inset-x-auto lg:right-0 lg:top-full lg:mt-2 lg:w-72 bg-[var(--surface)] border border-[var(--border-color)] rounded-xl shadow-2xl p-4 z-50 text-xs animate-fade-in space-y-3">
                                        <div className="space-y-1">
                                            <div className="font-semibold text-[var(--text)]">
                                                {currentPosterId ? 'Abandon changes or start fresh?' : 'Start a fresh poster?'}
                                            </div>
                                            <p className="text-[11px] text-[var(--text2)] leading-relaxed">
                                                {currentPosterId
                                                    ? 'Revert to your last saved version, or clear the canvas for a brand-new design.'
                                                    : 'This clears the current artwork, tracklist, and custom layout positions.'}
                                            </p>
                                        </div>

                                        <div className="flex flex-col gap-1.5 pt-1">
                                            {currentPosterId && (
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        loadPoster(currentPosterId);
                                                        setIsResetConfirmOpen(false);
                                                    }}
                                                    className="w-full py-2 px-3 rounded-lg bg-[var(--surface2)] hover:bg-[var(--surface3)] text-[var(--text)] border border-[var(--border-color)] font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                                                >
                                                    <RotateCcw size={13} />
                                                    <span>Abandon Unsaved Changes</span>
                                                </button>
                                            )}
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    createNewPoster();
                                                    setIsResetConfirmOpen(false);
                                                }}
                                                className="w-full py-2 px-3 rounded-lg bg-red-500/15 hover:bg-red-500/25 text-red-400 border border-red-500/30 font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                                            >
                                                <FilePlus2 size={13} />
                                                <span>{currentPosterId ? 'Start Fresh Blank Poster' : 'Abandon & Start Fresh'}</span>
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setIsResetConfirmOpen(false)}
                                                className="w-full py-1.5 px-3 rounded-lg text-[var(--text3)] hover:text-[var(--text)] font-medium transition-colors cursor-pointer"
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <button
                                onClick={savePoster}
                                className={`btn px-2.5 sm:px-3.5 ${saveStatus === 'saved' ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : ''}`}
                                title="Save design to browser storage (Ctrl+S)"
                                aria-label={currentPosterId ? 'Update poster' : 'Save poster'}
                            >
                                {saveStatus === 'saved' ? (
                                    <Check size={14} className="text-emerald-500" />
                                ) : (
                                    <Save size={14} />
                                )}
                                <span className="hidden sm:inline">
                                    {saveStatus === 'saved' ? 'Saved' : currentPosterId ? 'Update' : 'Save'}
                                </span>
                            </button>

                            {/* Export Menu Popover */}
                            <div className="relative" ref={exportMenuRef}>
                                <button
                                    onClick={() => {
                                        setIsResetConfirmOpen(false);
                                        setIsMobileMenuOpen(false);
                                        setIsExportOpen(prev => !prev);
                                    }}
                                    disabled={exportStatus === 'exporting'}
                                    className="btn btn-primary px-2.5 sm:px-3.5 text-xs sm:text-[13px] whitespace-nowrap"
                                    title="Export print-ready file (Ctrl+E)"
                                >
                                    {exportStatus === 'exporting' ? (
                                        <Loader2 size={14} className="animate-spin" />
                                    ) : (
                                        <Download size={14} />
                                    )}
                                    <span>{exportStatus === 'exporting' ? 'Rendering...' : 'Export'}</span>
                                    <ChevronDown size={13} className={`transition-transform duration-150 ${isExportOpen ? 'rotate-180' : ''}`} />
                                </button>

                                {isExportOpen && (() => {
                                    const fmt = config.exportFormat || 'png';
                                    const isSvg = fmt === 'svg';
                                    const dpi = config.print?.dpi || 300;
                                    const multiplier = isSvg ? 1 : (dpi === 300 ? 4 : dpi === 150 ? 2 : 1);
                                    const outWidth = config.width * multiplier;
                                    const outHeight = config.height * multiplier;

                                    return (
                                    <div className="fixed inset-x-3 top-14 sm:left-auto sm:right-3 sm:w-72 lg:absolute lg:inset-x-auto lg:right-0 lg:top-full lg:mt-2 lg:w-72 max-h-[calc(100dvh-5rem)] overflow-y-auto bg-[var(--surface)] border border-[var(--border-color)] rounded-xl shadow-2xl p-4 z-50 text-xs animate-fade-in space-y-3.5">
                                        <div className="flex items-center justify-between pb-2 border-b border-[var(--border-color)]">
                                            <span className="font-semibold text-[var(--text)] flex items-center gap-1.5">
                                                <Printer size={13} className="text-[var(--accent)]" />
                                                Download for Print
                                            </span>
                                            <span className="text-[11px] text-[var(--text3)] font-mono">
                                                {isSvg ? 'Vector (Infinite)' : `${outWidth}×${outHeight}px`}
                                            </span>
                                        </div>

                                        {/* Format Selection */}
                                        <div>
                                            <label className="text-[11px] font-medium text-[var(--text2)] block mb-1.5">File Format</label>
                                            <div className="grid grid-cols-4 gap-1.5">
                                                {(['png', 'jpg', 'pdf', 'svg'] as const).map(itemFmt => (
                                                    <button
                                                        key={itemFmt}
                                                        onClick={() => setConfig({ exportFormat: itemFmt })}
                                                        className={`py-1.5 px-2 text-center rounded-md font-semibold uppercase text-[11px] border transition-all flex flex-col items-center justify-center ${fmt === itemFmt ? 'bg-[var(--accent)] text-[var(--accent-foreground)] border-[var(--accent)]' : 'bg-[var(--surface2)] text-[var(--text2)] border-[var(--border-color)] hover:border-[var(--border-hover)]'}`}
                                                        title={itemFmt === 'svg' ? 'Vector SVG (Infinite Resolution Print)' : itemFmt.toUpperCase()}
                                                    >
                                                        <span>{itemFmt}</span>
                                                        {itemFmt === 'svg' && (
                                                            <span className={`text-[9px] tracking-wider px-1 py-0.5 rounded font-bold mt-0.5 ${fmt === itemFmt ? 'bg-black/15 text-[var(--accent-foreground)]' : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'}`}>
                                                                VEC
                                                            </span>
                                                        )}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Print DPI Selection (Constrained for SVG) */}
                                        {isSvg ? (
                                            <div className="p-2.5 rounded-lg bg-[var(--surface2)] border border-[var(--border-color)] text-[11px] text-[var(--text2)] leading-relaxed">
                                                <strong className="text-[var(--text)] block mb-0.5">Vector SVG — Infinite Resolution</strong>
                                                Scales cleanly to any frame size with razor-sharp typography.
                                            </div>
                                        ) : (
                                            <div>
                                                <label className="text-[11px] font-medium text-[var(--text2)] block mb-1.5">Print Resolution</label>
                                                <div className="grid grid-cols-3 gap-1.5">
                                                    {[
                                                        { dpi: 72, label: '72 DPI', sub: 'Web' },
                                                        { dpi: 150, label: '150 DPI', sub: 'Proof' },
                                                        { dpi: 300, label: '300 DPI', sub: 'Print' },
                                                    ].map(item => (
                                                        <button
                                                            key={item.dpi}
                                                            onClick={() => updatePrintConfig({ dpi: item.dpi as any })}
                                                            className={`py-1.5 px-2 rounded-md border text-center transition-all ${dpi === item.dpi ? 'bg-[var(--accent)]/15 text-[var(--accent)] border-[var(--accent)] font-semibold' : 'bg-[var(--surface2)] text-[var(--text2)] border-[var(--border-color)] hover:border-[var(--border-hover)]'}`}
                                                        >
                                                            <div className="text-[11px]">{item.label}</div>
                                                            <div className="text-[10px] opacity-80">{item.sub}</div>
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {/* Quality Slider for JPG */}
                                        {fmt === 'jpg' && (
                                            <div>
                                                <div className="flex justify-between items-center text-[11px] mb-1">
                                                    <span className="font-medium text-[var(--text2)]">JPEG Quality</span>
                                                    <span className="font-mono text-[var(--text3)]">{Math.round((config.exportQuality || 1) * 100)}%</span>
                                                </div>
                                                <input
                                                    type="range"
                                                    min="0.5"
                                                    max="1"
                                                    step="0.05"
                                                    value={config.exportQuality ?? 1}
                                                    onChange={(e) => setConfig({ exportQuality: parseFloat(e.target.value) })}
                                                    className="w-full accent-[var(--accent)] h-1.5 bg-[var(--surface2)] rounded-lg cursor-pointer"
                                                />
                                            </div>
                                        )}

                                        {/* Download Button */}
                                        <button
                                            disabled={exportStatus === 'exporting'}
                                            onClick={() => {
                                                setIsExportOpen(false);
                                                triggerExport(fmt, config.exportQuality || 1, config.exportTransparent || false);
                                            }}
                                            className="btn btn-primary w-full py-2 flex items-center justify-center gap-2 font-semibold shadow-sm"
                                        >
                                            <Download size={14} />
                                            <span>Download {fmt.toUpperCase()}</span>
                                        </button>
                                    </div>
                                    );
                                })()}
                            </div>
                        </>
                    )}

                    {/* Mobile Overflow Menu */}
                    <div className="relative lg:hidden" ref={mobileMenuRef}>
                        <button
                            type="button"
                            onClick={() => {
                                setIsExportOpen(false);
                                setIsResetConfirmOpen(false);
                                setIsMobileMenuOpen(prev => !prev);
                            }}
                            className="tbtn"
                            aria-label="Studio menu"
                            aria-expanded={isMobileMenuOpen}
                        >
                            {isMobileMenuOpen ? <X size={17} /> : <Menu size={17} />}
                        </button>

                        {isMobileMenuOpen && (
                            <div className="fixed inset-x-3 top-14 sm:left-auto sm:right-3 sm:w-64 bg-[var(--surface)] border border-[var(--border-color)] rounded-xl shadow-2xl p-2 z-50 text-xs animate-fade-in space-y-1">
                                {view === 'editor' && (
                                    <div className="px-2.5 py-2 border-b border-[var(--border-color)] mb-1">
                                        <div className="font-semibold text-[var(--text)] truncate">
                                            {metadata.album || 'Untitled Album'}
                                        </div>
                                        <div className="text-[11px] text-[var(--text3)] truncate">
                                            {metadata.artist || 'Artist Name'}
                                        </div>
                                    </div>
                                )}

                                <button
                                    type="button"
                                    onClick={() => {
                                        navigateView('editor');
                                        setIsMobileMenuOpen(false);
                                    }}
                                    className={`w-full flex items-center gap-2.5 px-2.5 py-2.5 rounded-lg transition-colors ${view === 'editor' ? 'bg-[var(--accent)]/15 text-[var(--accent)] font-semibold' : 'text-[var(--text2)] hover:bg-[var(--surface2)] hover:text-[var(--text)]'}`}
                                >
                                    <Sliders size={15} />
                                    <span>Studio Canvas</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        navigateView('gallery');
                                        setIsMobileMenuOpen(false);
                                    }}
                                    className={`w-full flex items-center gap-2.5 px-2.5 py-2.5 rounded-lg transition-colors ${view === 'gallery' ? 'bg-[var(--accent)]/15 text-[var(--accent)] font-semibold' : 'text-[var(--text2)] hover:bg-[var(--surface2)] hover:text-[var(--text)]'}`}
                                >
                                    <LayoutGrid size={15} />
                                    <span>Saved Posters</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        navigateView('settings');
                                        setIsMobileMenuOpen(false);
                                    }}
                                    className={`w-full flex items-center gap-2.5 px-2.5 py-2.5 rounded-lg transition-colors ${view === 'settings' ? 'bg-[var(--accent)]/15 text-[var(--accent)] font-semibold' : 'text-[var(--text2)] hover:bg-[var(--surface2)] hover:text-[var(--text)]'}`}
                                >
                                    <SettingsIcon size={15} />
                                    <span>Preferences & Settings</span>
                                </button>

                                <div className="h-px bg-[var(--border-color)] my-1" />

                                {view === 'editor' && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsMobileMenuOpen(false);
                                            setIsResetConfirmOpen(true);
                                        }}
                                        className="w-full flex items-center gap-2.5 px-2.5 py-2.5 rounded-lg text-[var(--text2)] hover:bg-[var(--surface2)] hover:text-[var(--text)] transition-colors"
                                    >
                                        <FilePlus2 size={15} />
                                        <span>Start Fresh / Reset</span>
                                    </button>
                                )}

                                <button
                                    type="button"
                                    onClick={() => {
                                        setTheme(theme === 'dark' ? 'light' : 'dark');
                                    }}
                                    className="w-full flex items-center gap-2.5 px-2.5 py-2.5 rounded-lg text-[var(--text2)] hover:bg-[var(--surface2)] hover:text-[var(--text)] transition-colors"
                                >
                                    {theme === 'dark' ? (
                                        <Sun size={15} className="text-[var(--accent)]" />
                                    ) : (
                                        <Moon size={15} className="text-[var(--accent)]" />
                                    )}
                                    <span>{theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}</span>
                                </button>

                                <Link
                                    href="/"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="w-full flex items-center gap-2.5 px-2.5 py-2.5 rounded-lg text-[var(--text2)] hover:bg-[var(--surface2)] hover:text-[var(--text)] transition-colors"
                                >
                                    <Home size={15} />
                                    <span>Back to Homepage</span>
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </header>

            {/* MAIN WORKSPACE AREA */}
            <div className="main flex-1 flex overflow-hidden min-h-0">
                {/* DESKTOP STUDIO SIDEBAR */}
                {view === 'editor' && (
                    <aside className="sidebar hidden lg:flex z-20">
                        <Sidebar />
                    </aside>
                )}

                {/* CANVAS WORKSPACE */}
                <main className={`flex-1 min-w-0 relative bg-[var(--studio-canvas-bg)] ${view === 'editor' ? 'overflow-hidden flex justify-center items-center' : 'overflow-y-auto flex justify-center items-start'}`}>
                    {renderContent()}
                </main>
            </div>

            {/* MOBILE INSPECTOR BOTTOM SHEET */}
            {view === 'editor' && mobileSheetSection !== null && (
                <>
                    <div
                        className="fixed inset-0 bg-black/50 backdrop-blur-[2px] z-40 lg:hidden"
                        onClick={() => setMobileSheetSection(null)}
                        aria-hidden="true"
                    />
                    <section
                        role="dialog"
                        aria-label="Poster Inspector"
                        className="fixed inset-x-0 bottom-0 z-50 lg:hidden bg-[var(--surface)] border-t border-[var(--border-color)] rounded-t-2xl shadow-2xl flex flex-col max-h-[80dvh] animate-fade-in"
                    >
                        <div className="flex flex-col border-b border-[var(--border-color)] px-3 pt-2 pb-2 gap-2 shrink-0">
                            <div className="w-10 h-1 rounded-full bg-[var(--border-hover)] mx-auto" />
                            <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-1 overflow-x-auto min-w-0">
                                    {(
                                        [
                                            { id: 'artwork', label: 'Artwork', Icon: ImageIcon },
                                            { id: 'content', label: 'Tracks', Icon: Music },
                                            { id: 'typography', label: 'Style', Icon: Type },
                                            { id: 'print', label: 'Print', Icon: Printer },
                                        ] as const
                                    ).map(({ id, label, Icon }) => {
                                        const active = mobileSheetSection === id;
                                        return (
                                            <button
                                                key={id}
                                                type="button"
                                                onClick={() => setMobileSheetSection(id)}
                                                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 whitespace-nowrap transition-colors ${active ? 'bg-[var(--accent)]/15 text-[var(--accent)] font-semibold' : 'text-[var(--text2)] hover:bg-[var(--surface2)]'}`}
                                            >
                                                <Icon size={13} />
                                                <span>{label}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setMobileSheetSection(null)}
                                    className="px-2.5 min-h-[36px] rounded-lg bg-[var(--surface2)] text-xs font-medium text-[var(--text)] hover:bg-[var(--surface3)] flex items-center gap-1 shrink-0"
                                >
                                    <span>Done</span>
                                    <X size={14} />
                                </button>
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto overscroll-contain pb-[calc(1rem+env(safe-area-inset-bottom))]">
                            <Sidebar activeSection={mobileSheetSection} />
                        </div>
                    </section>
                </>
            )}

            {/* MOBILE BOTTOM NAVIGATION / INSPECTOR BAR */}
            <nav
                aria-label={view === 'editor' ? 'Poster Inspector Controls' : 'Studio Views'}
                className="lg:hidden shrink-0 bg-[var(--surface)] border-t border-[var(--border-color)] px-2 pt-1.5 pb-[calc(0.375rem+env(safe-area-inset-bottom))] z-30"
            >
                {view === 'editor' ? (
                    <div className="grid grid-cols-4 gap-1">
                        {(
                            [
                                { id: 'artwork', label: 'Artwork', Icon: ImageIcon },
                                { id: 'content', label: 'Tracks', Icon: Music },
                                { id: 'typography', label: 'Style', Icon: Type },
                                { id: 'print', label: 'Print', Icon: Printer },
                            ] as const
                        ).map(({ id, label, Icon }) => {
                            const active = mobileSheetSection === id;
                            return (
                                <button
                                    key={id}
                                    type="button"
                                    onClick={() => setMobileSheetSection(prev => (prev === id ? null : id))}
                                    className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 rounded-lg text-[10px] font-medium transition-colors ${active ? 'bg-[var(--accent)]/15 text-[var(--accent)]' : 'text-[var(--text2)] hover:bg-[var(--surface2)]'}`}
                                >
                                    <Icon size={16} />
                                    <span>{label}</span>
                                </button>
                            );
                        })}
                    </div>
                ) : (
                    <div className="grid grid-cols-3 gap-1">
                        <button
                            type="button"
                            onClick={() => navigateView('editor')}
                            className="min-h-[44px] flex flex-col items-center justify-center gap-0.5 rounded-lg text-[10px] font-medium text-[var(--text2)] hover:bg-[var(--surface2)] transition-colors"
                        >
                            <Sliders size={16} />
                            <span>Studio</span>
                        </button>
                        <button
                            type="button"
                            onClick={() => navigateView('gallery')}
                            className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 rounded-lg text-[10px] font-medium transition-colors ${view === 'gallery' ? 'bg-[var(--accent)]/15 text-[var(--accent)]' : 'text-[var(--text2)] hover:bg-[var(--surface2)]'}`}
                        >
                            <LayoutGrid size={16} />
                            <span>Saved</span>
                        </button>
                        <button
                            type="button"
                            onClick={() => navigateView('settings')}
                            className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 rounded-lg text-[10px] font-medium transition-colors ${view === 'settings' ? 'bg-[var(--accent)]/15 text-[var(--accent)]' : 'text-[var(--text2)] hover:bg-[var(--surface2)]'}`}
                        >
                            <SettingsIcon size={16} />
                            <span>Settings</span>
                        </button>
                    </div>
                )}
            </nav>

            {/* Save Storage Quota Error Banner */}
            {saveStatus === 'error' && (
                <div className="fixed bottom-16 lg:bottom-10 right-4 z-50 max-w-sm bg-[var(--surface)] border border-red-500/40 rounded-xl p-3.5 shadow-2xl text-xs flex items-start gap-2.5 animate-fade-in">
                    <AlertCircle size={16} className="text-red-400 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                        <div className="font-semibold text-[var(--text)]">Browser storage is full</div>
                        <p className="text-[var(--text2)] leading-relaxed">
                            Delete an older saved poster in Saved Posters, or download your poster directly via Export.
                        </p>
                    </div>
                </div>
            )}

            {/* Post-Export Print & Frame Guide Card */}
            {exportStatus === 'success' && lastExportMeta && (
                <div className="fixed bottom-16 lg:bottom-10 left-4 right-4 sm:left-auto sm:right-6 z-50 sm:w-96 bg-[var(--surface)] border border-emerald-500/30 rounded-2xl p-4 shadow-2xl text-xs space-y-2.5 animate-fade-in">
                    <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2">
                            <span className="w-6 h-6 rounded-full bg-emerald-500/15 text-emerald-500 flex items-center justify-center shrink-0">
                                <Check size={14} />
                            </span>
                            <div>
                                <div className="font-semibold text-[var(--text)]">Print Ready — Downloaded!</div>
                                <div className="text-[11px] font-mono text-[var(--text3)]">
                                    {lastExportMeta.format.toUpperCase()} • {lastExportMeta.format === 'svg' ? 'Vector' : `${lastExportMeta.dpi} DPI (${lastExportMeta.widthPx}×${lastExportMeta.heightPx}px)`}
                                </div>
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={() => setExportState({ exportStatus: 'idle' })}
                            className="p-1 rounded-lg text-[var(--text3)] hover:text-[var(--text)] hover:bg-[var(--surface2)] transition-colors"
                            aria-label="Close print guide"
                        >
                            <X size={14} />
                        </button>
                    </div>
                    <p className="text-[var(--text2)] leading-relaxed">
                        <strong className="text-[var(--text)]">Next step to frame:</strong> Print at 100% scale on 200gsm uncoated matte paper at any local or online print shop—sized for <span className="text-[var(--text)]">{lastExportMeta.presetLabel}</span>.
                    </p>
                </div>
            )}

            {/* Inline Export Error Card (Replaces native alert) */}
            {exportStatus === 'error' && (
                <div className="fixed bottom-16 lg:bottom-10 left-4 right-4 sm:left-auto sm:right-6 z-50 sm:w-96 bg-[var(--surface)] border border-red-500/40 rounded-2xl p-4 shadow-2xl text-xs space-y-3 animate-fade-in">
                    <div className="flex items-start justify-between gap-2">
                        <div className="flex items-start gap-2">
                            <AlertCircle size={16} className="text-red-400 shrink-0 mt-0.5" />
                            <div>
                                <div className="font-semibold text-[var(--text)]">Export didn&apos;t finish</div>
                                <p className="text-[var(--text2)] mt-0.5 leading-relaxed">
                                    {exportError || 'Something interrupted rendering. Your poster edits are intact.'}
                                </p>
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={() => setExportState({ exportStatus: 'idle', exportError: null })}
                            className="p-1 rounded-lg text-[var(--text3)] hover:text-[var(--text)]"
                            aria-label="Dismiss export error"
                        >
                            <X size={14} />
                        </button>
                    </div>
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={() => triggerExport(config.exportFormat || 'png', config.exportQuality || 1, config.exportTransparent || false)}
                            className="btn btn-primary py-1.5 px-3 text-xs"
                        >
                            Retry
                        </button>
                        <button
                            type="button"
                            onClick={() => triggerExport('png', 1, false)}
                            className="btn py-1.5 px-3 text-xs"
                        >
                            Try PNG instead
                        </button>
                    </div>
                </div>
            )}

            {/* STUDIO STATUS BAR */}
            <footer className="status-bar select-none hidden lg:flex">
                <div className="flex items-center gap-2">
                    <span className="inline-block w-2 h-2 rounded-full bg-[var(--accent)]" />
                    <span className="font-semibold text-[var(--text)]">
                        {view === 'editor' ? 'Pressroom Studio' : view === 'gallery' ? 'Saved Posters' : 'Settings'}
                    </span>
                    {view === 'editor' && (
                        <>
                            <span className="opacity-40">•</span>
                            <span className="text-[var(--text2)]">
                                {config.print?.preset ? config.print.preset.toUpperCase() : 'CUSTOM'} • {config.print?.dpi || 300} DPI
                            </span>
                            <span className="opacity-40">•</span>
                            <span className="text-[var(--text3)]">
                                Style: <strong className="capitalize text-[var(--text2)]">{config.template}</strong>
                            </span>
                        </>
                    )}
                </div>

                <div className="flex-1" />

                <div className="hidden sm:flex items-center gap-1.5 text-[var(--text3)]">
                    <ShieldCheck size={12} className="text-emerald-500" />
                    <span>Client-side local processing • 100% private</span>
                </div>
            </footer>

            {/* Shared Instant Album Search & Auto-Fill Modal */}
            <AlbumSearchModal
                isOpen={isSearchModalOpen}
                onClose={closeSearchModal}
                initialQuery={searchInitialQuery}
            />
        </div>
    );
}
