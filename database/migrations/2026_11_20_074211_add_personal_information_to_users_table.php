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
        Schema::table('users', function (Blueprint $table) {
            $table-> unsignedInteger("age")->nullable();
            $table->string("adresse")->nullable();
            $table->string("numero_tel")->nullable();
            $table->string("nom")->nullable();
            $table->string("prenom")->nullable();

        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['age', 'adresse', 'numero_tel', 'nom', 'prenom']);
        });
    }
};
