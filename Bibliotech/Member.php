<?php

class Member extends User{
    private int $id;
    protected string $role = "Member";
    private $Emprunt = [];
}