<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Fine extends Model
{
    protected $fillable = [
        'booking_id', 'car_return_id', 'type', 'amount',
        'description', 'status', 'paid_at',
    ];

    protected $casts = ['paid_at' => 'datetime'];

    public function booking(): BelongsTo
    {
        return $this->belongsTo(Booking::class);
    }

    public function carReturn(): BelongsTo
    {
        return $this->belongsTo(CarReturn::class);
    }
}