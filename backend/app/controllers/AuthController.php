<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;
use Twilio\Rest\Client;
use Firebase\JWT\JWT;

class AuthController extends Controller {

    private $userModel;

    public function __construct() {
        $this->userModel = new UserModel(); // Make sure you have UserModel
    }

    // -------------------
    // REGISTER
    // -------------------
    public function register() {
        $data = json_decode(file_get_contents('php://input'), true);

        $name = $data['name'] ?? '';
        $email = $data['email'] ?? '';
        $phone = $data['phone'] ?? '';
        $password = $data['password'] ?? '';

        if (!$name || !$email || !$phone || !$password) {
            return $this->jsonError('All fields are required.');
        }

        $existingUser = $this->userModel->getUserByEmail($email);
        if($existingUser) return $this->jsonError('Email already registered.');

        $code = rand(100000, 999999);
        $expires = date('Y-m-d H:i:s', strtotime('+10 minutes'));

        $this->userModel->createUser([
            'name' => $name,
            'email' => $email,
            'phone' => $phone,
            'password_hash' => password_hash($password, PASSWORD_BCRYPT),
            'is_active' => 0,
            'verification_code' => $code,
            'code_expires_at' => $expires
        ]);

        $this->sendEmail($email, $code);
        $this->sendSMS($phone, $code);

        echo json_encode(['status'=>'ok', 'message'=>'Verification code sent via Email & SMS']);
    }

    // -------------------
    // VERIFY CODE
    // -------------------
    public function verifyCode() {
        $data = json_decode(file_get_contents('php://input'), true);
        $email = $data['email'] ?? '';
        $code = $data['code'] ?? '';

        $user = $this->userModel->getUserByEmail($email);
        if(!$user) return $this->jsonError('User not found');

        if($user->verification_code == $code && strtotime($user->code_expires_at) > time()) {
            $this->userModel->verifyUser($email);
            echo json_encode(['status'=>'ok', 'message'=>'Account activated']);
        } else {
            $this->jsonError('Invalid or expired code');
        }
    }

    // -------------------
    // LOGIN
    // -------------------
    public function login() {
        $data = json_decode(file_get_contents('php://input'), true);
        $email = $data['email'] ?? '';
        $password = $data['password'] ?? '';

        $user = $this->userModel->getUserByEmail($email);
        if(!$user || !password_verify($password, $user->password_hash)) {
            return $this->jsonError('Invalid credentials');
        }

        if(!$user->is_active) return $this->jsonError('Account not verified');

        $token = $this->generateToken($user->id);
        echo json_encode(['status'=>'ok','token'=>$token]);
    }

    // -------------------
    // SEND EMAIL
    // -------------------
    private function sendEmail($to, $code) {
        $mail = new PHPMailer(true);
        try {
            $mail->isSMTP();
            $mail->Host = 'smtp.example.com';
            $mail->SMTPAuth = true;
            $mail->Username = 'your_email@example.com';
            $mail->Password = 'your_email_password';
            $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
            $mail->Port = 587;

            $mail->setFrom('no-reply@example.com', 'Hotel App');
            $mail->addAddress($to);

            $mail->isHTML(true);
            $mail->Subject = 'Verification Code';
            $mail->Body    = "Your verification code is <b>$code</b>";

            $mail->send();
        } catch (Exception $e) {
            error_log("Email could not be sent. Mailer Error: {$mail->ErrorInfo}");
        }
    }

    // -------------------
    // SEND SMS (Twilio)
    // -------------------
    private function sendSMS($phone, $code) {
        $sid = 'TWILIO_SID';
        $token = 'TWILIO_AUTH_TOKEN';
        $from = '+1234567890';

        $client = new Client($sid, $token);
        try {
            $client->messages->create(
                $phone,
                ['from'=>$from, 'body'=>"Your verification code is $code"]
            );
        } catch (Exception $e) {
            error_log("SMS could not be sent: ".$e->getMessage());
        }
    }

    // -------------------
    // GENERATE JWT TOKEN
    // -------------------
    private function generateToken($userId) {
        $key = 'your_secret_key';
        $payload = [
            'iss' => 'hotel-app',
            'sub' => $userId,
            'iat' => time(),
            'exp' => time() + 3600
        ];

        return JWT::encode($payload, $key, 'HS256');
    }

    // -------------------
    // HELPER
    // -------------------
    private function jsonError($msg) {
        echo json_encode(['status'=>'error','message'=>$msg]);
        exit;
    }
}
