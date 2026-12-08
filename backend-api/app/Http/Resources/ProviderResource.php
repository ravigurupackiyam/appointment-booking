<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProviderResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id'            => $this->id,
            'business_name' => $this->business_name,
            'bio'           => $this->bio,
            'phone'         => $this->phone,
            'timezone'      => $this->timezone,
            'is_active'     => $this->is_active,
            'services'      => ServiceResource::collection($this->whenLoaded('services'))
        ];
    }
}
