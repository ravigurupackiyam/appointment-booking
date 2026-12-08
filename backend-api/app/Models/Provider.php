<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Provider extends Model
{
    protected $fillable = ['user_id', 'business_name', 'bio', 'phone', 'timezone', 'is_active'];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
    public function services(): HasMany
    {
        return $this->hasMany(Service::class);
    }
    public function availabilityRules(): HasMany
    {
        return $this->hasMany(AvailabilityRule::class);
    }
    public function appointments(): HasMany
    {
        return $this->hasMany(Appointment::class);
    }
}
