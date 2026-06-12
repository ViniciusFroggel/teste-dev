<?php

namespace App\Domain\Character;

interface CharacterRepository
{
    public function upsert(Character $character): void;
    public function findAll(array $filters, int $page, int $perPage): array;
    public function findById(int $externalId): ?Character;
}