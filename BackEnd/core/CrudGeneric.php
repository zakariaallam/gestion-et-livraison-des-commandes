<?php
require_once 'Database.php';
class CrudGeneric {
     protected string $tableName;

    public function Create($data){
        $column = implode(",",array_keys($data));
        $value = ":" . implode(",:",array_keys($data));
      $sql = "INSERT INTO $this->tableName ($column) VALUES ($value)";
      $stmt = Database::connexion()->prepare($sql);
      $stmt->execute($data);
    }

    public function Update($data,$id){
        $column = array_keys($data);
        $update = implode(",", array_map(function ($key) {
             return "$key = :$key";
        },$column));
        $sql = "UPDATE $this->tableName SET $update WHERE id= :id ";
        $stmt = Database::connexion()->prepare($sql);
        $data['id'] = $id;
        $stmt->execute($data);
    }

    public function getAll(){
        $sql = "SELECT * FROM $this->tableName";
        $stmt = Database::connexion()->prepare($sql);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
    public function getById($id){
        $sql = "SELECT * FROM $this->tableName WHERE id = :id";
        $stmt = Database::connexion()->prepare($sql);
        $stmt->bindParam("id",$id);
        $stmt->execute();
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }
    public function getByEmail($email){
        $sql = "SELECT * FROM $this->tableName WHERE email = :email";
        $stmt = Database::connexion()->prepare($sql);
        $stmt->bindParam("email",$email);
        $stmt->execute();
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    public function getAllById($id,$pk){
        $sql = "SELECT * FROM $this->tableName WHERE $pk = :$pk and deleted_at IS NULL";
        $stmt = Database::connexion()->prepare($sql);
        $stmt->bindParam("$pk",$id);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
    public function getAllByIdSimple($id,$pk){
        $sql = "SELECT * FROM $this->tableName WHERE $pk = :$pk ";
        $stmt = Database::connexion()->prepare($sql);
        $stmt->bindParam("$pk",$id);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function Delete($id){
        $sql = "DELETE FROM $this->tableName WHERE id = :id";
        $stmt = Database::connexion()->prepare($sql);
        $stmt->bindParam("id",$id);
        $stmt->execute();
    }
    public function SoftDelete($id){
        $sql = "UPDATE $this->tableName SET  deleted_at = NOW() WHERE id = :id";
        $stmt = Database::connexion()->prepare($sql);
        $stmt->bindParam("id",$id);
        $stmt->execute();
    }
}