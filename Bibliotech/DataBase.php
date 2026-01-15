<?php

class DataBase{
    public static string $dsn = "pgsql:host=postgres;dbname=Bibliotech";
    public static string $user = "root";
    public static string $pass = "root123";
    public static PDO $pdo;
    
    
    public static function Connextion(){
        try{
            static::$pdo = new PDO(static::$dsn,static::$user,static::$pass);
        }
        catch(PDOException $e){
               echo $e->getMessage();
        }

        return static::$pdo;
    }
}