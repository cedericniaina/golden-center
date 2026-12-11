<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('vendeurs', function (Blueprint $table) {
        $table->foreignId('user_id')->unique()->constrained('users');
        $table->string('nom');
        $table->string('prenom');
        $table->string('telephone')->unique();
        $table->text('biographie')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('vendeurs', function (Blueprint $table) {
            $table->dropForeign(['user_id']);
            $table->dropColumn([
            'user_id',
            'nom',
            'prenom',
            'telephone',
            'biographie'
        ]);
        });
    }
};
