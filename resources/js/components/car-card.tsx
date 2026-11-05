import { Link } from '@inertiajs/react';
import { photoUrl, rupiah } from '@/lib/utils';

export type CarItem = {
    id: number;
    name: string;
    transmission: string;
    seats: number;
    price_per_day: number;
    status: string;
    photo: string | null;
    category: { name: string };
};

const statusStyle: Record<string, string> = {
    tersedia: 'bg-green-100 text-green-800',
    disewa: 'bg-blue-100 text-blue-800',
    perawatan: 'bg-amber-100 text-amber-800',
};

const statusLabel: Record<string, string> = {
    tersedia: 'Tersedia',
    disewa: 'Disewa',
    perawatan: 'Perawatan',
};

export default function CarCard({ car }: { car: CarItem }) {
    const photo = photoUrl(car.photo);

    return (
        <div className="rounded-xl border border-slate-200 bg-white p-3">
            <Link href={`/katalog/${car.id}`} className="block">
                <div className="flex h-32 items-center justify-center overflow-hidden rounded-lg bg-slate-200 text-sm">
                    {photo ? (
                        <img src={photo} alt={car.name} className="h-full w-full object-cover" />
                    ) : (
                        'Foto belum ada'
                    )}
                </div>
            </Link>

            <div className="mt-3 flex items-center justify-between gap-2">
                <span className="font-semibold">{car.name}</span>
                <span
                    className={`rounded-full px-2 py-0.5 text-xs font-semibold ${statusStyle[car.status]}`}
                >
                    {statusLabel[car.status]}
                </span>
            </div>

            <p className="mt-1 text-xs capitalize">
                {car.category.name} · {car.transmission} · {car.seats} Kursi
            </p>

            <div className="mt-3 flex items-center justify-between">
                <span className="font-bold text-blue-700">
                    {rupiah(car.price_per_day)} <span className="text-xs font-normal">/hari</span>
                </span>
                {car.status === 'tersedia' ? (
                    <Link
                        href={`/mobil/${car.id}/sewa`}
                        className="rounded-lg bg-blue-700 px-4 py-1.5 text-sm font-semibold text-white"
                    >
                        Sewa
                    </Link>
                ) : (
                    <span className="rounded-lg bg-slate-200 px-4 py-1.5 text-sm">Sewa</span>
                )}
            </div>
        </div>
    );
}