<?php

use App\Models\Category;
use App\Models\Post;
use App\Models\User;
use Database\Seeders\RoleAndPermissionSeeder;

test('post tabs count search results across statuses and leave all categories available', function () {
    $this->seed(RoleAndPermissionSeeder::class);
    $user = User::factory()->create();
    $user->assignRole('Author');
    $news = Category::factory()->create(['name' => 'News']);
    $other = Category::factory()->create(['name' => 'Other']);
    $post = Post::factory()->create(['title' => 'Orbit launch', 'category_id' => $news->id]);
    Post::factory()->create(['title' => 'Report', 'category_id' => $news->id, 'excerpt' => 'Orbit', 'status' => 'published']);
    Post::factory()->create(['title' => 'Orbit', 'category_id' => $other->id]);
    Post::factory()->create(['title' => 'Unrelated', 'excerpt' => null, 'category_id' => $news->id]);

    $this->actingAs($user)->get(route('admin.posts.index', [
        'category' => $news->id,
        'search' => 'Orbit',
        'status' => 'draft',
    ]))->assertInertia(fn ($page) => $page->component('Admin/Posts/Index')
        ->where('statusCounts.draft', 1)
        ->where('statusCounts.published', 1)
        ->has('posts.data', 1)
        ->where('posts.data.0.id', $post->id)
        ->has('categories', 2)
        ->where('categories.1.id', $other->id));

    $this->get(route('admin.posts.index', ['search' => 'NoMatchingTitle12345']))
        ->assertInertia(fn ($page) => $page->has('statusCounts', 0)
            ->has('posts.data', 0)
            ->has('categories', 2));
});
