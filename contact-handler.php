<?php
declare(strict_types=1);

$companyName = 'Rapid Restore Connect';
$recipientEmail = 'support@rapidrestoreconnect.com';
$fromEmail = 'no-reply@rapidrestoreconnect.com';

$allowedServices = [
    'Water extraction',
    'Structural drying',
    'Mold prevention',
    'Burst pipe cleanup',
    'Storm or flood damage',
    'Sewage backup cleanup',
    'Repair and reconstruction',
];

function wantsJson(): bool
{
    $accept = $_SERVER['HTTP_ACCEPT'] ?? '';
    $requestedWith = $_SERVER['HTTP_X_REQUESTED_WITH'] ?? '';
    return stripos($accept, 'application/json') !== false || strtolower($requestedWith) === 'xmlhttprequest';
}

function cleanLine(string $value): string
{
    return trim(str_replace(["\r", "\n"], ' ', $value));
}

function cleanText(string $value, int $limit): string
{
    $value = trim(str_replace("\0", '', $value));
    if (function_exists('mb_substr')) {
        return mb_substr($value, 0, $limit);
    }
    return substr($value, 0, $limit);
}

function respond(int $status, array $payload): void
{
    http_response_code($status);

    if (wantsJson()) {
        header('Content-Type: application/json; charset=UTF-8');
        echo json_encode($payload);
        exit;
    }

    $result = !empty($payload['success']) ? 'sent' : 'error';
    header('Location: contact.html?form=' . $result);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respond(405, ['success' => false, 'message' => 'Request method not allowed.']);
}

if (!empty($_POST['website_url'] ?? '')) {
    respond(200, ['success' => true, 'message' => 'Request received.']);
}

$name = cleanLine((string)($_POST['name'] ?? ''));
$phone = cleanLine((string)($_POST['phone'] ?? ''));
$email = cleanLine((string)($_POST['email'] ?? ''));
$service = cleanLine((string)($_POST['service'] ?? ''));
$message = cleanText((string)($_POST['message'] ?? ''), 4000);

$errors = [];

if ($name === '' || strlen($name) > 120) {
    $errors[] = 'Please enter your name.';
}

if ($phone === '' || strlen($phone) > 60) {
    $errors[] = 'Please enter a valid phone number.';
}

if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'Please enter a valid email address.';
}

if ($message === '' || strlen($message) < 10) {
    $errors[] = 'Please describe what happened.';
}

if (!in_array($service, $allowedServices, true)) {
    $service = 'Not specified';
}

if ($errors) {
    respond(422, ['success' => false, 'message' => implode(' ', $errors)]);
}

$replyTo = $email !== '' ? $email : $recipientEmail;
$subject = cleanLine('New water damage request - ' . $service);
$submittedAt = gmdate('Y-m-d H:i:s') . ' UTC';
$ip = cleanLine((string)($_SERVER['REMOTE_ADDR'] ?? 'Unknown'));
$userAgent = cleanLine((string)($_SERVER['HTTP_USER_AGENT'] ?? 'Unknown'));

$body = implode("\n", [
    'New water damage request',
    '',
    'Submitted: ' . $submittedAt,
    'Name: ' . $name,
    'Phone: ' . $phone,
    'Email: ' . ($email !== '' ? $email : 'Not provided'),
    'Service needed: ' . $service,
    '',
    'Message:',
    $message,
    '',
    'Technical details:',
    'IP: ' . $ip,
    'User agent: ' . $userAgent,
    '',
    'Reminder: This site is a homeowner connection service. Confirm license, insurance, scope, and pricing before any work is authorized.',
]);

$headers = [
    'From: ' . $companyName . ' <' . $fromEmail . '>',
    'Reply-To: ' . $replyTo,
    'Content-Type: text/plain; charset=UTF-8',
    'X-Mailer: PHP/' . phpversion(),
];

$sent = function_exists('mail') && @mail($recipientEmail, $subject, $body, implode("\r\n", $headers));

if (!$sent) {
    respond(500, ['success' => false, 'message' => 'The request could not be sent right now. Please call or email us directly.']);
}

respond(200, ['success' => true, 'message' => 'Request submitted.']);
