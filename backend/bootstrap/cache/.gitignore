<?php

namespace App\Domain\Character;

class Character
{
    public function __construct(
        public readonly int $externalId,
        public readonly string $name,
        public readonly string $status,
        public readonly string $species,
        public readonly string $type,
        public readonly string $gender,
        public readonly string $origin,
        public readonly string $location,
        public readonly string $image,
    ) {}

    public static function fromArray(array $data): self
    {
        return new self(
            externalId: $data['id'],
            name: $data['name'],
            status: $data['status'],
            species: $data['species'],
            type: $data['type'] ?? '',
            gender: $data['gender'],
            origin: $data['origin']['name'] ?? '',
            location: $data['location']['name'] ?? '',
            image: $data['image'] ?? '',
        );
    }
}