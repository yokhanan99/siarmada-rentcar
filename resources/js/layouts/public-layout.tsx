import { Link, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';
import { waLink } from '@/lib/utils'; // Mengarah ke file utils.ts yang baru saja kita edit

type AuthUser = { name: string; role?: string };

export default function PublicLayout({ children }: { children: ReactNode }) {
    const page = usePage<{ auth?: { user: AuthUser | null } }>();
    const user = page.props.auth?.user;
    const path = page.url.split('?')[0];

    const menu = [
        { href: '/', label: 'Beranda' },
        { href: '/tentang-kami', label: 'Tentang Kami' },
        { href: '/katalog', label: 'Katalog Mobil' },
    ];

    const isActive = (href: string) =>
        href === '/' ? path === '/' : path.startsWith(href);

    const initials = user?.name
        .split(' ')
        .map((w) => w[0])
        .slice(0, 2)
        .join('')
        .toUpperCase();

    return (
        <div className="min-h-screen bg-[#f3f6fb] text-[#0b1f4b]">
            <header className="border-b border-slate-200 bg-white">
                <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
                    <Link href="/" className="font-bold">
                        SIARMADA <span className="text-sm font-normal">Garasi Bunga</span>
                    </Link>

                    <nav className="flex flex-wrap items-center gap-1 text-sm">
                        {menu.map((m) => (
                            <Link
                                key={m.href}
                                href={m.href}
                                className={`rounded-lg px-3 py-2 ${
                                    isActive(m.href) ? 'bg-blue-700 font-semibold text-white' : ''
                                }`}
                            >
                                {m.label}
                            </Link>
                        ))}
                        <a
                            href={waLink()}
                            target="_blank"
                            rel="noreferrer"
                            className="rounded-lg px-3 py-2"
                        >
                            Kontak (WhatsApp)
                        </a>
                    </nav>

                    <div className="flex items-center gap-3 text-sm">
                        {user ? (
                            <Link
                                href="/dashboard"
                                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0b1f4b] font-semibold text-white"
                            >
                                {initials}
                            </Link>
                        ) : (
                            <>
                                <Link href="/login">Masuk</Link>
                                <Link
                                    href="/register"
                                    className="rounded-lg bg-blue-700 px-4 py-2 font-semibold text-white"
                                >
                                    Daftar
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </header>

            <main className="mx-auto max-w-6xl px-4 py-6">{children}</main>
        </div>
    );
}