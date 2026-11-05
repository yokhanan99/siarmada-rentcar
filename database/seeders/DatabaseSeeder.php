<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::factory()->create([
            'name' => 'Admin Garasi',
            'email' => 'admin@mail.com',
            'password' => Hash::make('password'),
            'role' => 'admin',
        ]);

        User::factory()->create([
            'name' => 'Andi Pratama',
            'email' => 'andi@email.com',
            'password' => Hash::make('password'),
            'phone' => '081234567890',
            'address' => 'Jl. Melati No. 10, Sukabumi',
            'role' => 'pelanggan',
        ]);

        $now = now();

        foreach (['MPV', 'SUV', 'Hatchback', 'LCGC'] as $name) {
            DB::table('categories')->insert([
                'name' => $name,
                'created_at' => $now,
                'updated_at' => $now,
            ]);
        }

        // category_id: 1 = MPV, 2 = SUV, 3 = Hatchback, 4 = LCGC
        $cars = [
            [1, 'Toyota Avanza', 'B 1234 KZ', 'matic', 7, 2022, 350000],
            [3, 'Honda Brio', 'B 5678 QW', 'matic', 5, 2022, 300000],
            [1, 'Toyota Innova', 'B 4321 XY', 'matic', 7, 2022, 450000],
            [2, 'Fortuner', 'B 3210 JA', 'matic', 7, 2022, 700000],
            [4, 'Toyota Calya', 'B 7788 RT', 'manual', 7, 2022, 250000],
            [1, 'Mitsubishi Xpander', 'B 9876 MN', 'matic', 7, 2022, 400000],
        ];

        foreach ($cars as [$category, $name, $plate, $transmission, $seats, $year, $price]) {
            DB::table('cars')->insert([
                'category_id' => $category,
                'name' => $name,
                'plate' => $plate,
                'transmission' => $transmission,
                'seats' => $seats,
                'year' => $year,
                'price_per_day' => $price,
                'created_at' => $now,
                'updated_at' => $now,
            ]);
        }
    }
}