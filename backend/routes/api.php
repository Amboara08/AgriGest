<?php

use Illuminate\Support\Facades\Route;

Route::get('/health', function () {
    return response()->json([
        'success' => true,
        'application' => 'AgriGest API',
        'status' => 'ok',
        'message' => 'API opérationnelle',
    ]);
});
