<?php

namespace App\Infrastructure\Eloquent;

use App\Domain\Character\Character;
use App\Domain\Character\CharacterRepository;
use App\Models\Character as CharacterModel;

class EloquentCharacterRepository implements CharacterRepository
{
    public function upsert(Character $character): void
    {
        CharacterModel::updateOrCreate(
            ['external_id' => $character->externalId],
            [
                'name'     => $character->name,
                'status'   => $character->status,
                'species'  => $character->species,
                'type'     => $character->type,
                'gender'   => $character->gender,
                'origin'   => $character->origin,
                'location' => $character->location,
                'image'    => $character->image,
            ]
        );
    }

    public function findAll(array $filters, int $page, int $perPage): array
    {
        $paginator = CharacterModel::filter($filters)->paginate($perPage, ['*'], 'page', $page);

        return [
            'data' => $paginator->items(),
            'meta' => [
                'current_page' => $paginator->currentPage(),
                'last_page'    => $paginator->lastPage(),
                'per_page'     => $paginator->perPage(),
                'total'        => $paginator->total(),
            ],
        ];
    }

    public function findById(int $externalId): ?Character
    {
        $model = CharacterModel::where('external_id', $externalId)->first();

        if (!$model) return null;

        return new Character(
            externalId: $model->external_id,
            name:       $model->name,
            status:     $model->status,
            species:    $model->species,
            type:       $model->type ?? '',
            gender:     $model->gender,
            origin:     $model->origin ?? '',
            location:   $model->location ?? '',
            image:      $model->image ?? '',
        );
    }
}
