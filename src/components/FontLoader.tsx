'use client';

import { useEffect } from 'react';
import { usePosterStore } from '@/store/posterStore';

const SYSTEM_FONTS = new Set([
    'Arial', 'Verdana', 'Helvetica', 'Times New Roman', 'Courier New', 'Georgia', 'serif', 'sans-serif'
]);

function ensureFontPreconnect() {
    if (!document.getElementById('gf-preconnect')) {
        const l1 = document.createElement('link');
        l1.id = 'gf-preconnect';
        l1.rel = 'preconnect';
        l1.href = 'https://fonts.googleapis.com';
        document.head.appendChild(l1);
    }
    if (!document.getElementById('gf-preconnect-static')) {
        const l2 = document.createElement('link');
        l2.id = 'gf-preconnect-static';
        l2.rel = 'preconnect';
        l2.href = 'https://fonts.gstatic.com';
        l2.crossOrigin = 'anonymous';
        document.head.appendChild(l2);
    }
}

function loadGoogleFont(fontName: string) {
    if (!fontName || SYSTEM_FONTS.has(fontName)) return;

    const fontId = `font-${fontName.replace(/\s+/g, '-')}`;
    if (document.getElementById(fontId)) return;

    ensureFontPreconnect();

    const link = document.createElement('link');
    link.id = fontId;
    link.rel = 'stylesheet';
    // Request font with display=swap
    link.href = `https://fonts.googleapis.com/css2?family=${fontName.replace(/\s+/g, '+')}&display=swap`;
    document.head.appendChild(link);
}

export function FontLoader() {
    const fontFamily = usePosterStore((state) => state.config.fontFamily);
    const signatureFont = usePosterStore((state) => state.config.signature?.fontFamily);

    useEffect(() => {
        ensureFontPreconnect();
    }, []);

    useEffect(() => {
        if (fontFamily) {
            loadGoogleFont(fontFamily);
        }
        if (signatureFont) {
            loadGoogleFont(signatureFont);
        }
    }, [fontFamily, signatureFont]);

    return null;
}
