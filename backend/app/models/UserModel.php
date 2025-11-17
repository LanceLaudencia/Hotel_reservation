<?php
defined('PREVENT_DIRECT_ACCESS') OR exit('No direct script access allowed');

/**
 * Model: UserModel
 * 
 * Automatically generated via CLI.
 */
class UserModel extends Model {
    protected $table = 'users';
    protected $primary_key = 'id';

    public function __construct()
    {
        parent::__construct();
    }
      public function createUser($data) {
        return $this->db->insert($this->table, $data);
    }

    public function getUserByEmail($email) {
        return $this->db->get_where($this->table, ['email'=>$email])->row();
    }

    public function verifyUser($email) {
        return $this->db->update($this->table, ['is_active'=>1, 'verification_code'=>null], ['email'=>$email]);
    }

    public function updateVerificationCode($email, $code, $expires) {
        return $this->db->update($this->table, [
            'verification_code'=>$code,
            'code_expires_at'=>$expires
        ], ['email'=>$email]);
    }
}
