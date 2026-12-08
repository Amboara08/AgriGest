<?php

use Illuminate\Support\Facades\Artisan;

Artisan::command('agrigest:about', function () {
    $this->info('AgriGest - plateforme de gestion maraîchère');
})->purpose('Afficher les informations du projet AgriGest');
