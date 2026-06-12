<?php

namespace App\Infrastructure\Http;

use Illuminate\Support\Facades\Http;

class RickAndMortyApiClient
{
    private string $baseUrl = 'https://rickandmortyapi.com/api';

    public function fetchCharacters(int $page = 1): array
    {
        $response = Http::withoutVerifying()
            ->withHeaders([
                'User-Agent' => 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
                'Accept'     => 'application/json',
            ])
            ->get("{$this->baseUrl}/character", [
                'page' => $page,
            ]);

        if ($response->failed()) {
            throw new \Exception("Falha ao buscar personagens da API: " . $response->status());
        }

        return $response->json();
    }
}
