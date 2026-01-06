<?php
require_once __DIR__ . '/../core/CrudGeneric.php';
abstract class User extends CrudGeneric {
    protected string $fullName;
    protected string $phone;
    protected string $email;
    protected string $password;
    protected string $role;

    public function __construct($fullName,$phone,$email,$password){
        $this->fullName = $fullName;
        $this->phone = $phone;
        $this->email = $email;
        $this->password = $password;
    }
}