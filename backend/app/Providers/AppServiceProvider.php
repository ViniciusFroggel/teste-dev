<?php

namespace App\Providers;

use App\Domain\Character\CharacterRepository;
use App\Infrastructure\Eloquent\EloquentCharacterRepository;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->app->bind(CharacterRepository::class, EloquentCharacterRepository::class);
    }

    public function boot(): void
    {
        //
    }
}
