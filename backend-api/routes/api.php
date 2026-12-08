<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\Provider\ProfileController;
use App\Http\Controllers\Api\Provider\ServiceController;
use App\Http\Controllers\Api\PublicProviderController;

// Route::get('/user', function (Request $request) {
//     return $request->user();
// })->middleware('auth:sanctum');

Route::prefix('auth')->group(function () {
    Route::post('register', [AuthController::class, 'register']);
    Route::post('login', [AuthController::class, 'login']);

    Route::middleware('auth:sanctum')->group(function () {
        Route::post('logout', [AuthController::class, 'logout']);
        Route::get('me', [AuthController::class, 'me']);
    });
});
// Public
Route::get('providers', [PublicProviderController::class, 'index']);
Route::get('providers/{provider}', [PublicProviderController::class, 'show']);

// Provider-only
Route::middleware(['auth:sanctum', 'role:provider'])
    ->prefix('provider')
    ->group(function () {
        Route::get('profile', [ProfileController::class, 'show']);
        Route::post('profile', [ProfileController::class, 'store']);
        Route::put('profile', [ProfileController::class, 'update']);

        Route::middleware('has.provider')
            ->apiResource('services', ServiceController::class);
    });
