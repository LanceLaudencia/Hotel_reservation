<?php
defined('PREVENT_DIRECT_ACCESS') OR exit('No direct script access allowed');

/**
 * Model: RoomModel
 * 
 * Automatically generated via CLI.
 */
class RoomModel extends Model {
    protected $table = 'rooms';
    protected $primary_key = 'id';

    public function __construct()
    {
        parent::__construct();

    }
     public function countAvailable()
    {
        $sql = "SELECT COUNT(*) AS total FROM rooms WHERE status = 'Available'";
        $query = $this->db->query($sql);
        return $query->row['total'];
    }
   public function getAll()
    {
        return $this->db->table($this->table)->getAll();
    }

    // Get a single room
    public function getById($id)
    {
        return $this->db->table($this->table)->where("id", $id)->get();
    }

    // Create room
    public function create($data)
    {
        return $this->db->table($this->table)->insert($data);
    }

    // Update room
    public function updateRoom($id, $data)
    {
        return $this->db->table($this->table)->where("id", $id)->update($data);
    }

    // Delete room
    public function deleteRoom($id)
    {
        return $this->db->table($this->table)->where("id", $id)->delete();
    }
}