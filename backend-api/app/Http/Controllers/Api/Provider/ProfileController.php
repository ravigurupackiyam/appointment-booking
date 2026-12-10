<?php

namespace App\Http\Controllers\Api\Provider;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreProviderRequest;
use App\Http\Requests\UpdateProviderRequest;
use App\Http\Resources\ProviderResource;
use Illuminate\Http\Request;

class ProfileController extends Controller
{
    public function show(Request $request)
    {
        $provider = $request->user()->provider;
        abort_unless($provider, 404, 'Profile not created yet.');
        return new ProviderResource($provider);
    }

    public function store(StoreProviderRequest $request)
    {
        $user = $request->user();
        if ($user->provider) {
            return response()->json(['message' => 'Profile already exists.'], 409);
        }
        $provider = $user->provider()->create($request->validated());
        return (new ProviderResource($provider))
            ->response()
            ->setStatusCode(201);
    }

    public function update(UpdateProviderRequest $request)
    {
        $provider = $request->user()->provider;
        abort_unless($provider, 404, 'Profile not created yet.');
        $provider->update($request->validated());
        return new ProviderResource($provider);
    }
}
