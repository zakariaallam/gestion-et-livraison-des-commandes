<?php

class Emprunt{
    private int $id;
    private string $debu;
    private string $fin;
    private Member $momber;
    private Liver $liver;

    public function CreateEmprunt(){
        $sql = "INSERT INTO Emprunt (debu,fin,momber_id,liver_id) VALUES (:debu,:fin,:momber_id,:liver_id)";
    }

    public function getDebu(){
        return $this->debu;
    }

    public function setDebu($debu){
        $this->debu = $debu;
        return $this;
    }

    public function getFin(){
        return $this->debu;
    }

    public function setFin($fin){
        $this->fin = $fin;
        return $this;
    }
}