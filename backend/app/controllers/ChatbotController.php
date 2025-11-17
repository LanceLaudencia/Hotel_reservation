<?php
defined('PREVENT_DIRECT_ACCESS') OR exit('No direct script access allowed');

/**
 * Controller: ChatbotController
 * 
 * Automatically generated via CLI.
 */
class ChatbotController extends Controller {
    public function __construct()
    {
        parent::__construct();
    }
      public function checkAvailability()
    {
        $rooms = $this->call->model('RoomModel')->countAvailable();
        echo json_encode(["available_rooms" => $rooms]);
    }

    public function roomRates()
    {
        echo json_encode([
            "standard" => 1200,
            "deluxe" => 1800
        ]);
    }
}
