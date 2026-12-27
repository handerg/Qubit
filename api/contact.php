<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Método no permitido']);
    exit;
}

$raw = file_get_contents('php://input');
$input = is_string($raw) && $raw !== '' ? json_decode($raw, true) : $_POST;
if (!is_array($input)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Formato de solicitud inválido']);
    exit;
}

$clean = static function (string $key, int $max = 500) use ($input): string {
    $val = trim((string)($input[$key] ?? ''));
    return mb_substr($val, 0, $max);
};

$name    = $clean('name', 120);
$company = $clean('company', 120);
$email   = $clean('email', 160);
$phone   = $clean('phone', 60);
$service = $clean('service', 120);
$message = $clean('message', 3000);

if ($name === '' || $email === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Por favor completa nombre, correo válido y mensaje.']);
    exit;
}

$storageDir = dirname(__DIR__) . '/storage';
if (!is_dir($storageDir)) {
    mkdir($storageDir, 0770, true);
}

$ticketId = 'QB-' . strtoupper(substr(bin2hex(random_bytes(3)), 0, 6));
$lead = [
    'id'         => $ticketId,
    'created_at' => gmdate('c'),
    'name'       => $name,
    'company'    => $company,
    'email'      => $email,
    'phone'      => $phone,
    'service'    => $service,
    'message'    => $message,
    'ip'         => $_SERVER['HTTP_X_FORWARDED_FOR'] ?? ($_SERVER['REMOTE_ADDR'] ?? 'unknown'),
];

$leadsFile = $storageDir . '/leads.json';
$fp = fopen($leadsFile, 'c+');
if ($fp === false) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'No se pudo abrir el almacenamiento de solicitudes']);
    exit;
}

flock($fp, LOCK_EX);
$contents = stream_get_contents($fp);
$existing = is_string($contents) && $contents !== '' ? json_decode($contents, true) : [];
if (!is_array($existing)) {
    $existing = [];
}
array_unshift($existing, $lead);
ftruncate($fp, 0);
rewind($fp);
fwrite($fp, json_encode($existing, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
fflush($fp);
flock($fp, LOCK_UN);
fclose($fp);

echo json_encode([
    'ok' => true,
    'id' => $ticketId,
]);
