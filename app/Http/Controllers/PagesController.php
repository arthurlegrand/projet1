<?php

namespace App\Http\Controllers;

use App\Models\Post;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PagesController extends Controller
{    
    public function index()
    {
        $posts = Post::latest()->select(['id', 'title', 'body'])->get();
        return Inertia::render('Posts/Index', [
            'posts' => $posts
        ]);
    }

    public function services()
    {
        $titlefromcontroller = "Nos Services";
        $services = ["Programmation web", "Introduction à la gestion d'entreprise", "De nouvelles rencontres", "Mais surtout, beaucoup de fun !"];
        return Inertia::render('Services', [
            'title' => $titlefromcontroller,
            'services' => $services
        ]);
    }



    public function about()
    {
        return Inertia::render('About');
    }
}