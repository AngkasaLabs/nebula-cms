<?php

use App\Models\User;
use Database\Seeders\RoleAndPermissionSeeder;

test('guests are redirected to the login page', function () {
    $this->get(route('admin.dashboard', absolute: false))->assertRedirect(route('login', absolute: false));
});

test('authenticated users can visit the dashboard', function () {
    $this->seed(RoleAndPermissionSeeder::class);

    $user = User::factory()->create();
    $user->assignRole('Author');

    $this->actingAs($user);

    $this->get(route('admin.dashboard', absolute: false))->assertOk();
});

test('dashboard separates creation, publication and upload days across two 90 day periods', function () {
    $this->freezeTime();
    $this->seed(RoleAndPermissionSeeder::class);
    $user = User::factory()->create();
    $user->assignRole('Author');
    \App\Models\Post::factory()->create([
        'created_at' => now()->subDays(179),
        'published_at' => now()->subDay(),
        'status' => 'published',
    ]);
    \App\Models\Post::factory()->create(['created_at' => now()->subDays(180)]);
    \Illuminate\Support\Facades\DB::table('media')->insert([
        'user_id' => $user->id, 'name' => 'photo', 'file_name' => 'photo.jpg',
        'mime_type' => 'image/jpeg', 'path' => 'photo.jpg', 'file_hash' => 'sample',
        'size' => 10, 'created_at' => now(),
    ]);

    $this->actingAs($user)->get(route('admin.dashboard'))
        ->assertInertia(fn ($page) => $page->has('activity', 180)
            ->where('activity.0.created', 1)
            ->where('activity.1.created', 0)
            ->where('activity.178.published', 1)
            ->where('activity.179.uploaded', 1)
            ->where('activity.179.date', now()->toDateString())
            ->where('statusDistribution.published', 1)
            ->where('statusDistribution.draft', 1));
});
