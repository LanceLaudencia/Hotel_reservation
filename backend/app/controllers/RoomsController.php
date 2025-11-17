<?php

class RoomsController extends Controller
{
    protected $roomModel;

    public function __construct()
    {
        parent::__construct();
        $this->roomModel = $this->call->model("RoomModel");
    }

    // ===========================================
    // GET ALL ROOMS
    // ===========================================
    public function index()
    {
         $roomModel = $this->call->model('RoomModel');
        $rooms = $roomModel->getAll();

        echo json_encode($rooms);
        
        header("Content-Type: application/json");
        $rooms = $this->roomModel->getAll();

        echo json_encode([
            "success" => true,
            "rooms" => $rooms
        ]);
    }

    // ===========================================
    // GET SINGLE ROOM
    // ===========================================
    public function show($id)
    {
        header("Content-Type: application/json");
        $room = $this->roomModel->getById($id);

        if ($room) {
            echo json_encode(["success" => true, "room" => $room]);
        } else {
            echo json_encode(["success" => false, "message" => "Room not found"]);
        }
    }

    // ===========================================
    // CREATE ROOM
    // ===========================================
    public function create()
    {
        header("Content-Type: application/json");

        $data = json_decode(file_get_contents("php://input"), true);

        if ($this->roomModel->create($data)) {
            echo json_encode(["success" => true, "message" => "Room created successfully"]);
        } else {
            echo json_encode(["success" => false, "message" => "Failed to create room"]);
        }
    }

    // ===========================================
    // UPDATE ROOM
    // ===========================================
    public function update($id)
    {
        header("Content-Type: application/json");

        $data = json_decode(file_get_contents("php://input"), true);

        if ($this->roomModel->updateRoom($id, $data)) {
            echo json_encode(["success" => true, "message" => "Room updated successfully"]);
        } else {
            echo json_encode(["success" => false, "message" => "Failed to update room"]);
        }
    }

    // ===========================================
    // DELETE ROOM
    // ===========================================
    public function delete($id)
    {
        header("Content-Type: application/json");

        if ($this->roomModel->deleteRoom($id)) {
            echo json_encode(["success" => true, "message" => "Room deleted successfully"]);
        } else {
            echo json_encode(["success" => false, "message" => "Failed to delete room"]);
        }
    }
}
