<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\VolController;
use App\Http\Controllers\AuthController;
/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API!
|
*/

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

Route::post('/register', [AuthController::class, 'registerMobile']);
Route::get('/vols-mobile', [VolController::class, 'getVolsApi']);
Route::post('/login', [AuthController::class, 'loginMobile']);
Route::post('/reserver-mobile', [VolController::class, 'storeReservationApi']);
Route::get('/mes-reservations', [VolController::class, 'getMyBookings']);







