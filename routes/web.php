<?php

use App\Http\Controllers\PublicController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;

Route::get('/', [PublicController::class, 'home'])->name('home');
Route::inertia('/tentang-kami', 'public/about')->name('about');
Route::get('/katalog', [PublicController::class, 'catalog'])->name('catalog');
Route::get('/katalog/{car}', [PublicController::class, 'show'])->name('cars.show');

Route::middleware(['auth'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
    Route::resource('users', UserController::class)->except('show');
});

require __DIR__.'/settings.php';