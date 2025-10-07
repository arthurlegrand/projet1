
<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\PagesController;
use App\Http\Controllers\PostsController;

require __DIR__.'/auth.php';

Route::middleware(['auth'])->group(function () {
    Route::get('/', [PagesController::class, 'Index'])->name('Index');
    Route::get('/services', [PagesController::class, 'Services'])->name('Services');
    Route::get('/about', [PagesController::class, 'About'])->name('About');
    Route::get('/welcome', [PagesController::class, 'Welcome'])->name('Welcome');

    Route::get('/dashboard', function () {
        return redirect()->route('Index');
    })->name('dashboard');
    
    Route::resource('posts', PostsController::class);
});