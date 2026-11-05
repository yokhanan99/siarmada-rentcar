import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import CarCard from '@/components/car-card';
import type { CarItem } from '@/components/car-card';
import PublicLayout from '@/layouts/public-layout';

type Category = { id: number; name: string };

type FormState = {
    q: string;
    category: string[];
    transmission: string[];
    min_price: string;
    max_price: string;
};

type Filters = {
    q?: string;
    category?: (string | number)[];
    transmission?: string[];
    min_price?: string;
    max_price?: string;
};

export default function Catalog({
    cars,
    categories,
    filters,
}: {
    cars: CarItem[];
    categories: Category[];
    filters: Filters;
}) {
    const [f, setF] = useState<FormState>({
        q: filters.q ?? '',
        category: (filters.category ?? []).map(String),
        transmission: filters.transmission ?? [],
        min_price: filters.min_price ?? '',
        max_price: filters.max_price ?? '',
    });

    const apply = (next: FormState) => {
        setF(next);
        router.get('/katalog', next, { preserveState: true, replace: true });
    };

    const toggle = (key: 'category' | 'transmission', value: string) => {
        const list = f[key];
        apply({
            ...f,
            [key]: list.includes(value) ? list.filter((v) => v !== value) : [...list, value],
        });
    };

    return (
        <PublicLayout>
            <Head title="Katalog Mobil" />

            <div className="grid gap-6 md:grid-cols-[260px_1fr]">
                <aside className="h-fit rounded-xl border border-slate-200 bg-white p-4">
                    <h2 className="mb-3 font-bold">Filter</h2>

                    <p className="text-sm font-semibold">Kategori</p>
                    {categories.map((c) => (
                        <label key={c.id} className="flex items-center gap-2 text-sm">
                            <input
                                type="checkbox"
                                checked={f.category.includes(String(c.id))}
                                onChange={() => toggle('category', String(c.id))}
                            />
                            {c.name}
                        </label>
                    ))}

                    <p className="mt-4 text-sm font-semibold">Transmisi</p>
                    {['matic', 'manual'].map((t) => (
                        <label key={t} className="flex items-center gap-2 text-sm capitalize">
                            <input
                                type="checkbox"
                                checked={f.transmission.includes(t)}
                                onChange={() => toggle('transmission', t)}
                            />
                            {t}
                        </label>
                    ))}

                    <p className="mt-4 text-sm font-semibold">Harga per hari</p>
                    <div className="mt-1 flex gap-2">
                        <input
                            type="number"
                            placeholder="Min"
                            value={f.min_price}
                            onChange={(e) => setF({ ...f, min_price: e.target.value })}
                            onBlur={() => apply(f)}
                            className="w-full rounded-lg border border-slate-300 px-2 py-1 text-sm"
                        />
                        <input
                            type="number"
                            placeholder="Maks"
                            value={f.max_price}
                            onChange={(e) => setF({ ...f, max_price: e.target.value })}
                            onBlur={() => apply(f)}
                            className="w-full rounded-lg border border-slate-300 px-2 py-1 text-sm"
                        />
                    </div>
                </aside>

                <section>
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                        <h1 className="text-3xl font-bold">Katalog Mobil</h1>
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                apply(f);
                            }}
                        >
                            <input
                                value={f.q}
                                onChange={(e) => setF({ ...f, q: e.target.value })}
                                placeholder="Cari mobil, merek, atau kategori"
                                className="w-72 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                            />
                        </form>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {cars.map((car) => (
                            <CarCard key={car.id} car={car} />
                        ))}
                    </div>

                    {cars.length === 0 && <p className="mt-4">Mobil tidak ditemukan.</p>}
                    <p className="mt-6 text-sm">
                        Pengunjung bisa melihat katalog. Tombol Sewa meminta login.
                    </p>
                </section>
            </div>
        </PublicLayout>
    );
}