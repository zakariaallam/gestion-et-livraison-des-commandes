<?php

class Liver {
    private int $id;
    private string $title;
    private string $description;
    private $Emprunt = [];
    private Categorie $categorie;

    public function getTitle(){
        return $this->title;
    }

    public function setTitle($title){
        $this->title = $title;
        return $this;
    }

    public function getDescription(){
        return $this->description;
    }

     public function setDescription($description){
        $this->description = $description;
        return $this;
    }

    public function CreateLivre($title,$description,$categrie_id){
        $sql = "INSERT INTO livre (title , description,categorie_id) VALUES (:title,:description,:categorie_id)";
        $stmt = DataBase::connexion()->prepare($sql);
        $stmt->bindParam("title",$title);
        $stmt->bindParam("description",$description);
        $stmt->bindParam("categorie_id",$categorie_id);

        $stmt->execute();
    }
    
    public function UpdateLivre($title,$description,$categorie_id,$id){
        $sql = "UPDATE livre SET title = :title , description = :description , categorie_id WHERE id = :id";
        $stmt = DataBase::connexion()->prepare($sql);
        $stmt->bindParam("title",$title);
        $stmt->bindParam("description",$description);
        $stmt->bindParam("categorie_id",$categorie_id);
        $stmt->bindParam("categorie_id",$id);

        $stmt->execute();
    }

    public function getAllLivre(){
        $sql = "SELECT * FROM livre l  JOIN Catigorie c ON l.id = c.id";
        $stmt = DataBase::connexion()->prepare($sql);
        $stmt->execute();
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    public function getLivre($id){
        $sql = "SELECT l.title , l.descripton ,c.name FROM livre l JOIN Categorie c ON c_id = l.id WHERE l.id =:id";
        $stmt = DataBase::connexion()->prepare($sql);
        $stmt->bindParam("id",$id);
        $stmt->execute();
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }
}