import { Head } from '@inertiajs/react';
import PublicLayout from '@/layouts/public-layout';
import { waLink } from '@/lib/utils';

export default function About() {
    return (
        <PublicLayout>
            <Head title="Tentang Kami" />
            <h1 className="text-3xl font-bold">Tentang Kami</h1>

            <div className="mt-6 grid gap-6 md:grid-cols-[1fr_2fr]">
                <div className="flex h-60 items-center justify-center rounded-xl bg-slate-200">
                    [FOTO GARASI]
                </div>
                <p className="leading-relaxed">
                    Garasi Bunga adalah penyedia layanan rental mobil yang berkomitmen
                    memberikan kemudahan, keamanan, dan kenyamanan bagi setiap pelanggan.
                    Pemesanan dilakukan online dalam satu halaman dan dibayar lewat QRIS.
                </p>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <h2 className="font-bold">Visi</h2>
                    <p className="mt-2">Menjadi penyedia rental mobil terpercaya di wilayah kami.</p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <h2 className="font-bold">Misi</h2>
                    <p className="mt-2">Armada terawat, harga transparan, dan layanan yang cepat.</p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <h2 className="font-bold">Alamat</h2>
                    <p className="mt-2">Jl. Raya Sukabumi No. 123, Sukabumi, Jawa Barat</p>
                    <a
                        href={waLink()}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-4 inline-block rounded-lg bg-blue-700 px-4 py-2 font-semibold text-white"
                    >
                        Hubungi via WhatsApp
                    </a>
                </div>
            </div>
        </PublicLayout>
    );
}