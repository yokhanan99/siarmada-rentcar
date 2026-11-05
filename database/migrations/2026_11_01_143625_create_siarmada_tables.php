<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('phone')->nullable()->after('email');
            $table->text('address')->nullable()->after('phone');
            $table->string('ktp_photo')->nullable();
            $table->string('sim_photo')->nullable();
            $table->enum('role', ['admin', 'pelanggan'])->default('pelanggan');
        });

        Schema::create('categories', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->timestamps();
        });

        Schema::create('cars', function (Blueprint $table) {
            $table->id();
            $table->foreignId('category_id')->constrained('categories');
            $table->string('name');
            $table->string('plate')->unique();
            $table->enum('transmission', ['matic', 'manual']);
            $table->unsignedTinyInteger('seats');
            $table->string('fuel')->default('Bensin');
            $table->unsignedSmallInteger('year');
            $table->unsignedInteger('price_per_day');
            $table->enum('status', ['tersedia', 'disewa', 'perawatan'])->default('tersedia');
            $table->string('photo')->nullable();
            $table->timestamps();
        });

        Schema::create('bookings', function (Blueprint $table) {
            $table->id();
            $table->string('code')->unique();
            $table->foreignId('user_id')->constrained('users');
            $table->foreignId('car_id')->constrained('cars');
            $table->date('start_date');
            $table->unsignedTinyInteger('duration_days');
            $table->date('end_date');
            $table->unsignedInteger('total_price');
            $table->enum('status', ['menunggu_bayar', 'aktif', 'selesai', 'dibatalkan'])->default('menunggu_bayar');
            $table->timestamps();
        });

        Schema::create('payments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('booking_id')->constrained('bookings');
            $table->enum('method', ['qris', 'transfer']);
            $table->string('bank')->nullable();
            $table->unsignedInteger('amount');
            $table->string('proof_photo')->nullable();
            $table->enum('status', ['menunggu', 'menunggu_verifikasi', 'lunas', 'ditolak'])->default('menunggu');
            $table->timestamp('expires_at')->nullable();
            $table->timestamp('paid_at')->nullable();
            $table->timestamps();
        });

        Schema::create('car_returns', function (Blueprint $table) {
            $table->id();
            $table->foreignId('booking_id')->unique()->constrained('bookings');
            $table->dateTime('due_at');
            $table->dateTime('returned_at');
            $table->unsignedSmallInteger('late_days')->default(0);
            $table->enum('condition', ['baik', 'rusak'])->default('baik');
            $table->text('notes')->nullable();
            $table->timestamps();
        });

        Schema::create('fines', function (Blueprint $table) {
            $table->id();
            $table->foreignId('booking_id')->constrained('bookings');
            $table->foreignId('car_return_id')->nullable()->constrained('car_returns');
            $table->enum('type', ['keterlambatan', 'kerusakan']);
            $table->unsignedInteger('amount');
            $table->text('description')->nullable();
            $table->enum('status', ['belum_dibayar', 'lunas'])->default('belum_dibayar');
            $table->timestamp('paid_at')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('fines');
        Schema::dropIfExists('car_returns');
        Schema::dropIfExists('payments');
        Schema::dropIfExists('bookings');
        Schema::dropIfExists('cars');
        Schema::dropIfExists('categories');

        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['phone', 'address', 'ktp_photo', 'sim_photo', 'role']);
        });
    }
};