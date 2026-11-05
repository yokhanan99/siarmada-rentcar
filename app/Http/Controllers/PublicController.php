<?php

namespace App\Http\Controllers;

use App\Models\Car;
use App\Models\Category;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PublicController extends Controller
{
    public function home()
    {
        return Inertia::render('public/home', [
            'cars' => Car::with('category')
                ->where('status', 'tersedia')
                ->latest()
                ->take(4)
                ->get(),
        ]);
    }

    public function catalog(Request $request)
    {
        $cars = Car::with('category')
            ->when($request->q, fn ($query, $v) => $query->where(
                fn ($w) => $w->where('name', 'like', "%{$v}%")
                    ->orWhereHas('category', fn ($c) => $c->where('name', 'like', "%{$v}%"))
            ))
            ->when($request->category, fn ($query, $v) => $query->whereIn('category_id', (array) $v))
            ->when($request->transmission, fn ($query, $v) => $query->whereIn('transmission', (array) $v))
            ->when($request->min_price, fn ($query, $v) => $query->where('price_per_day', '>=', (int) $v))
            ->when($request->max_price, fn ($query, $v) => $query->where('price_per_day', '<=', (int) $v))
            ->orderBy('name')
            ->get();

        return Inertia::render('public/catalog', [
            'cars' => $cars,
            'categories' => Category::orderBy('name')->get(['id', 'name']),
            'filters' => $request->only(['q', 'category', 'transmission', 'min_price', 'max_price']),
        ]);
    }

    public function show(Car $car)
    {
        return Inertia::render('public/car-detail', [
            'car' => $car->load('category'),
        ]);
    }
}