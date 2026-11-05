import { InertiaLinkProps } from '@inertiajs/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// ===== Fungsi bawaan template (dipakai komponen UI) =====
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function toUrl(url: NonNullable<InertiaLinkProps['href']>): string {
    return typeof url === 'string' ? url : url.url;
}

export function isSameUrl(
    url1: NonNullable<InertiaLinkProps['href']>,
    url2: NonNullable<InertiaLinkProps['href']>,
): boolean {
    return toUrl(url1) === toUrl(url2);
}

// ===== Fungsi kustom project siarmada =====
export const WA_NUMBER = '6287887837253';

export const rupiah = (n: number) =>
    'Rp ' + new Intl.NumberFormat('id-ID').format(n);

export const waLink = (text = '') =>
    `https://wa.me/${WA_NUMBER}${text ? '?text=' + encodeURIComponent(text) : ''}`;

export const photoUrl = (p: string | null) =>
    p ? `/storage/${p}` : '/images/default.png';