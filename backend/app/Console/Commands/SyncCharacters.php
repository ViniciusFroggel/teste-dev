<?php

namespace App\Console\Commands;

use App\Application\UseCases\SyncCharactersUseCase;
use Illuminate\Console\Command;

class SyncCharacters extends Command
{
    protected $signature = 'sync:characters';
    protected $description = 'Sincroniza personagens da API do Rick and Morty';

    public function __construct(
        private SyncCharactersUseCase $useCase,
    ) {
        parent::__construct();
    }

    public function handle(): void
    {
        $this->info('Iniciando sincronização...');
        $this->useCase->execute();
        $this->info('Sincronização concluída!');
    }
}
