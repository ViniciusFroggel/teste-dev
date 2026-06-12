<?php

namespace App\Application\UseCases;

use App\Domain\Character\CharacterRepository;

class ListCharactersUseCase
{
    public function __construct(
        private CharacterRepository $repository,
    ) {}

    public function execute(array $filters, int $page = 1, int $perPage = 20): array
    {
        return $this->repository->findAll($filters, $page, $perPage);
    }
}
