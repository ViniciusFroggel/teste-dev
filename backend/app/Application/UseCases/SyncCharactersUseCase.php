<?php

namespace App\Application\UseCases;

use App\Domain\Character\Character;
use App\Domain\Character\CharacterRepository;
use App\Infrastructure\Http\RickAndMortyApiClient;

class SyncCharactersUseCase
{
    public function __construct(
        private RickAndMortyApiClient $apiClient,
        private CharacterRepository $repository,
    ) {}

    public function execute(): void
    {
        $page = 1;

        do {
            $response = $this->apiClient->fetchCharacters($page);

            foreach ($response['results'] as $raw) {
                $character = Character::fromArray($raw);
                $this->repository->upsert($character);
            }

            $page++;
            sleep(1);
        } while (!empty($response['info']['next']));
    }
}
