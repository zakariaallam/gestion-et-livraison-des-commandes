<?php

class Database {
    private static ?PDO $conn = null;

    private function __construct(){}

    public static function connexion():PDO{
        if(self::$conn == null){
            self::$conn = new PDO(
        "pgsql:host=postgres;dbname=gestion_livraison;",
        "root",
        "root123"
        );
        };

        return self::$conn;
    }
}