<?php
// The visitor's own address. The site sits behind Hostinger's CDN, so REMOTE_ADDR is the CDN's server, shared by many
// visitors; the CDN adds the visitor's address as the last entry of X-Forwarded-For.
function client_addr() {
  $xff = array_map('trim', explode(',', (string)($_SERVER['HTTP_X_FORWARDED_FOR'] ?? '')));
  $last = end($xff);
  return filter_var($last, FILTER_VALIDATE_IP) ? $last : (string)($_SERVER['REMOTE_ADDR'] ?? '');
}
// Receives the enquiry form. Saves it privately and emails it to the office.
// Saved in _stats/inquiries.json (blocked from the web). No IP address is stored.
// Limits: 3 enquiries an hour from one connection, 60 an hour in total. The connection is kept only as a
// scrambled code (not the IP address), only for an hour, and only to apply that limit.
header('Content-Type: application/json');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');
function out($ok, $code = 200) { http_response_code($code); echo json_encode(['ok' => $ok]); exit; }
if ($_SERVER['REQUEST_METHOD'] !== 'POST') out(false, 405);
if (trim($_POST['website'] ?? '') !== '') out(true); // hidden trap field: bots fill it, people do not
function clean($v, $max) { $v = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F]/', '', (string)$v); return mb_substr(trim($v), 0, $max); }
$f = [
  'type' => clean($_POST['type'] ?? '', 80), 'location' => clean($_POST['location'] ?? '', 120),
  'drawings' => clean($_POST['drawings'] ?? '', 80), 'budget' => clean($_POST['budget'] ?? '', 80),
  'start' => clean($_POST['start'] ?? '', 80), 'details' => clean($_POST['details'] ?? '', 1500),
  'name' => clean($_POST['name'] ?? '', 100), 'phone' => clean($_POST['phone'] ?? '', 30), 'email' => clean($_POST['email'] ?? '', 120),
  'page' => clean($_POST['page'] ?? '', 120),
];
if ($f['type'] === '' || $f['location'] === '') out(false, 400);
if (!preg_match('/^[+0-9 ()-]{7,30}$/', $f['phone']) && !filter_var($f['email'], FILTER_VALIDATE_EMAIL)) out(false, 400);
if ($f['email'] !== '' && !filter_var($f['email'], FILTER_VALIDATE_EMAIL)) $f['email'] = '';

$dir = __DIR__ . '/_stats';
if (!is_dir($dir)) { @mkdir($dir, 0750, true); }
$keyFile = $dir . '/.key';
if (!is_file($keyFile)) { @file_put_contents($keyFile, bin2hex(random_bytes(32)), LOCK_EX); @chmod($keyFile, 0600); }
$who = substr(hash_hmac('sha256', client_addr(), trim((string)@file_get_contents($keyFile))), 0, 16);
$now = time();
// Check and record the limit first, under its own lock
$lh = @fopen($dir . '/.limits', 'c+');
if (!$lh) out(false, 500);
flock($lh, LOCK_EX);
$recent = array_values(array_filter((array)json_decode((string)stream_get_contents($lh), true), fn($r) => is_array($r) && ($r[0] ?? 0) > $now - 3600));
$mine = count(array_filter($recent, fn($r) => ($r[1] ?? '') === $who));
if ($mine >= 3 || count($recent) >= 60) { flock($lh, LOCK_UN); fclose($lh); out(false, 429); }
$recent[] = [$now, $who];
ftruncate($lh, 0); rewind($lh); fwrite($lh, json_encode($recent)); fflush($lh); flock($lh, LOCK_UN); fclose($lh);

$file = $dir . '/inquiries.json';
$fh = @fopen($file, 'c+');
if (!$fh) out(false, 500);
flock($fh, LOCK_EX);
$raw = stream_get_contents($fh);
$all = $raw ? json_decode($raw, true) : [];
if (!is_array($all)) $all = [];
$f['t'] = $now;
$f['when'] = gmdate('Y-m-d H:i', $now + 3 * 3600);
$all[] = $f;
$all = array_slice($all, -500);
ftruncate($fh, 0); rewind($fh); fwrite($fh, json_encode($all)); fflush($fh); flock($fh, LOCK_UN); fclose($fh);

$body = "New enquiry from the website\n\nProject: {$f['type']}\nSite: {$f['location']}\nDrawings: " . ($f['drawings'] ?: 'Not said') . "\nBudget: " . ($f['budget'] ?: 'Not said') . "\nStart: " . ($f['start'] ?: 'Not said') . "\nDetails: " . ($f['details'] ?: '-') . "\n\nName: " . ($f['name'] ?: '-') . "\nPhone: " . ($f['phone'] ?: '-') . "\nEmail: " . ($f['email'] ?: '-') . "\nPage: {$f['page']}\n";
$headers = "From: Redbay Website <hello@redbaygroup.co.ke>\r\nContent-Type: text/plain; charset=UTF-8\r\n";
if ($f['email'] !== '') $headers .= 'Reply-To: ' . str_replace(["\r", "\n"], '', $f['email']) . "\r\n";
@mail('hello@redbaygroup.co.ke', 'Website enquiry: ' . str_replace(["\r", "\n"], ' ', $f['type']) . ', ' . str_replace(["\r", "\n"], ' ', $f['location']), $body, $headers);
out(true);
