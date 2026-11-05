import { Head, Link } from '@inertiajs/react';
import type { CarItem } from '@/components/car-card';
import PublicLayout from '@/layouts/public-layout';
import { photoUrl, rupiah, waLink } from '@/lib/utils';

type Car = CarItem & { fuel: string; year: number };

export default function CarDetail({ car }: { car: Car }) {
    const photo = photoUrl(car.photo);

    const specs = [
        ['Kategori', car.category.name],
        ['Transmisi', car.transmission === 'matic' ? 'Matic' : 'Manual'],
        ['Kursi', String(car.seats)],
        ['Bahan bakar', car.fuel],
        ['Tahun', String(car.year)],
    ];

    return (
        <PublicLayout>
            <Head title={car.name} />

            <div className="grid gap-6 md:grid-cols-2">
                <div className="flex h-80 items-center justify-center overflow-hidden rounded-xl bg-slate-200">
                    {photo ? (
                        <img src={photo} alt={car.name} className="h-full w-full object-cover" />
                    ) : (
                        '[FOTO UTAMA]'
                    )}
                </div>

                <div>
                    <p className="text-sm">
                        <Link href="/katalog">Katalog</Link> › {car.name}
                    </p>
                    <h1 className="mt-1 text-3xl font-bold">{car.name}</h1>
                    <p className="mt-1 text-2xl font-bold text-blue-700">
                        {rupiah(car.price_per_day)} <span className="text-base font-normal">/hari</span>
                    </p>

                    <div className="mt-4 rounded-xl border border-slate-200 bg-white p-5">
                        <h2 className="mb-3 font-bold">Spesifikasi</h2>
                        {specs.map(([label, value]) => (
                            <div key={label} className="flex justify-between py-1">
                                <span>{label}</span>
                                <span className="font-semibold">{value}</span>
                            </div>
                        ))}
                    </div>

                    <div className="mt-4 flex flex-wrap gap-3">
                        {car.status === 'tersedia' && (
                            <Link
                                href={`/mobil/${car.id}/sewa`}
                                className="rounded-lg bg-blue-700 px-5 py-2.5 font-semibold text-white"
                            >
                                Sewa Sekarang
                            </Link>
                        )}
                        <a
                            href={waLink(`Halo Garasi Bunga, saya mau tanya soal ${car.name}`)}
                            target="_blank"
                            rel="noreferrer"
                            className="rounded-lg bg-green-700 px-5 py-2.5 font-semibold text-white"
                        >
                            Tanya via WhatsApp
                        </a>
                    </div>

                    <p className="mt-3 text-sm">
                        Pengunjung diminta login saat menekan Sewa Sekarang.
                    </p>
                </div>
            </div>
        </PublicLayout>
    );
}