<?php

namespace App\Http\Controllers;

use App\Application\UseCases\ListCharactersUseCase;
use App\Domain\Character\CharacterRepository;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CharacterController extends Controller
{
    public function __construct(
        private ListCharactersUseCase $listUseCase,
        private CharacterRepository $repository,
    ) {}

    public function index(Request $request): JsonResponse
    {
        $filters = $request->only(['name', 'status', 'species', 'gender']);
        $page    = (int) $request->get('page', 1);
        $perPage = (int) $request->get('per_page', 20);

        $result = $this->listUseCase->execute($filters, $page, $perPage);

        return response()->json($result);
    }

    public function show(int $id): JsonResponse
    {
        $character = $this->repository->findById($id);

        if (!$character) {
            return response()->json(['message' => 'Personagem não encontrado.'], 404);
        }

        return response()->json($character);
    }
}
