import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import CarCard from '@/components/car-card';
import type { CarItem } from '@/components/car-card';
import PublicLayout from '@/layouts/public-layout';

export default function Home({ cars }: { cars: CarItem[] }) {
    const today = new Date().toISOString().slice(0, 10);
    const [start, setStart] = useState(today);
    const [end, setEnd] = useState(today);

    const search = () =>
        router.get('/katalog', { start_date: start, end_date: end });

    return (
        <PublicLayout>
            <Head title="Beranda" />

            <section className="rounded-2xl bg-[#0b1f4b] px-8 py-12 text-white md:px-16">
                <h1 className="text-4xl font-bold">
                    Sewa Mobil dengan Mudah
                    <br />
                    di Garasi Bunga
                </h1>
                <p className="mt-4">
                    Armada terbaik, harga transparan, pemesanan dalam satu halaman.
                </p>
                <Link
                    href="/katalog"
                    className="mt-6 inline-block rounded-lg bg-blue-700 px-5 py-2.5 font-semibold"
                >
                    Lihat Mobil
                </Link>
            </section>

            <section className="mx-auto -mt-4 grid max-w-4xl items-end gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow md:grid-cols-4">
                <div>
                    <p className="text-sm font-semibold">Lokasi</p>
                    <p>Sukabumi</p>
                </div>
                <label className="text-sm font-semibold">
                    Tanggal Mulai
                    <input
                        type="date"
                        value={start}
                        min={today}
                        onChange={(e) => setStart(e.target.value)}
                        className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 font-normal"
                    />
                </label>
                <label className="text-sm font-semibold">
                    Tanggal Selesai
                    <input
                        type="date"
                        value={end}
                        min={start}
                        onChange={(e) => setEnd(e.target.value)}
                        className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 font-normal"
                    />
                </label>
                <button
                    onClick={search}
                    className="rounded-lg bg-blue-700 px-5 py-2.5 font-semibold text-white"
                >
                    Cari Mobil
                </button>
            </section>

            <h2 className="mt-8 mb-3 text-xl font-bold">Mobil Populer</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {cars.map((car) => (
                    <CarCard key={car.id} car={car} />
                ))}
            </div>
        </PublicLayout>
    );
}