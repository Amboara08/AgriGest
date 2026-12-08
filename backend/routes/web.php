<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return response()->json([
        'application' => 'AgriGest API',
        'message' => 'Bienvenue sur AgriGest. Consultez /api/health.',
    ]);
});
