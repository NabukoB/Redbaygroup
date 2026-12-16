<?php
// The visitor's own address. The site sits behind Hostinger's CDN, so REMOTE_ADDR is the CDN's server, shared by many
// visitors; the CDN adds the visitor's address as the last entry of X-Forwarded-For.
function client_addr() {
  $xff = array_map('trim', explode(',', (string)($_SERVER['HTTP_X_FORWARDED_FOR'] ?? '')));
  $last = end($xff);
  return filter_var($last, FILTER_VALIDATE_IP) ? $last : (string)($_SERVER['REMOTE_ADDR'] ?? '');
}
// Records one event (view, whatsapp, call, calc = used a calculator, form = sent the enquiry form) for one page, per day, and where the visit came from.
// No cookies, no IP addresses.
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); exit; }
$e = $_POST['e'] ?? '';
$p = $_POST['p'] ?? '';
$s = $_POST['s'] ?? '';
$landing = ($_POST['l'] ?? '') === '1';
if (!in_array($e, ['view', 'whatsapp', 'call', 'calc', 'form'], true)) { http_response_code(400); exit; }
if (!preg_match('#^/[a-z0-9/_-]{0,120}$#', $p)) { http_response_code(400); exit; }
$sources = ['facebook', 'instagram', 'google', 'other-search', 'whatsapp', 'tiktok', 'x', 'linkedin', 'other-site', 'direct'];
if (!in_array($s, $sources, true)) { $s = ''; }
$ua = strtolower($_SERVER['HTTP_USER_AGENT'] ?? '');
if ($ua === '' || preg_match('/bot|crawl|spider|preview|headless/', $ua)) { http_response_code(204); exit; }

$dir = __DIR__ . '/_stats';
if (!is_dir($dir)) { @mkdir($dir, 0750, true); }
$day = gmdate('Y-m-d', time() + 3 * 3600); // Nairobi date

// Opens a JSON file under a lock, lets $change edit it, writes it back. Keeps about a year of days.
function update_json($file, $change) {
  $fh = @fopen($file, 'c+');
  if (!$fh) return;
  flock($fh, LOCK_EX);
  $raw = stream_get_contents($fh);
  $data = $raw ? json_decode($raw, true) : [];
  if (!is_array($data)) { $data = []; }
  $data = $change($data);
  if (count($data) > 400) { ksort($data); $data = array_slice($data, -400, null, true); }
  ftruncate($fh, 0);
  rewind($fh);
  fwrite($fh, json_encode($data));
  fflush($fh);
  flock($fh, LOCK_UN);
  fclose($fh);
}

// Per-connection limits, so one robot cannot inflate the numbers. Keeps only a scrambled code of the connection
// (never the IP address), and forgets it the next day. A tap counts only if the same connection opened a page at
// least 2 seconds earlier in the last hour, and at most 2 taps and 100 page views a day count per connection.
$keyFile = $dir . '/.key';
if (!is_file($keyFile)) { @file_put_contents($keyFile, bin2hex(random_bytes(32)), LOCK_EX); @chmod($keyFile, 0600); }
$secret = trim((string)@file_get_contents($keyFile));
$who = substr(hash_hmac('sha256', client_addr() . '|' . $ua, $secret), 0, 16);
$now = time();
$allowed = false;
$lh = @fopen($dir . '/.hitlimits', 'c+');
if ($lh) {
  flock($lh, LOCK_EX);
  $lim = json_decode((string)stream_get_contents($lh), true);
  if (!is_array($lim) || ($lim['day'] ?? '') !== $day) { $lim = ['day' => $day, 'c' => []]; }
  $me = $lim['c'][$who] ?? [0, 0, 0]; // views, taps, time of last view
  if ($e === 'view') {
    $allowed = $me[0] < 100;
    $me[0]++; $me[2] = $now;
  } else {
    // WhatsApp and call taps share one budget; calculator use and form sends have their own
    $slot = in_array($e, ['whatsapp', 'call'], true) ? 1 : 3;
    $me[3] = $me[3] ?? 0;
    $allowed = $me[$slot] < ($slot === 1 ? 2 : 5) && $me[2] > 0 && $now - $me[2] >= 2 && $now - $me[2] <= 3600;
    if ($allowed) { $me[$slot]++; }
  }
  $lim['n'] = ($lim['n'] ?? 0) + 1; // requests today, and how many came through the CDN with the visitor's address
  if (isset($_SERVER['HTTP_X_FORWARDED_FOR'])) { $lim['xff'] = ($lim['xff'] ?? 0) + 1; }
  if (isset($lim['c'][$who]) || count($lim['c']) < 20000) { $lim['c'][$who] = $me; }
  ftruncate($lh, 0); rewind($lh); fwrite($lh, json_encode($lim)); fflush($lh); flock($lh, LOCK_UN); fclose($lh);
}
if (!$allowed) { http_response_code(204); exit; }

// Visitor paths: the pages each visitor opened today, in order, and any taps. The visitor is a short code that
// changes every day, so nobody can be followed from one day to the next. No IP address, no name, no cookie.
// Kept for 60 days.
$dev = preg_match('/ipad|tablet/', $ua) ? 'tablet' : (preg_match('/mobi|android|iphone/', $ua) ? 'mobile' : 'desktop');
$vid = substr(hash_hmac('sha256', $who . '|' . $day, $secret), 0, 8);
update_json($dir . '/paths.json', function ($data) use ($day, $vid, $p, $e, $s, $landing, $dev, $now) {
  if (!isset($data[$day][$vid])) {
    if (count($data[$day] ?? []) >= 3000) { return $data; }
    $data[$day][$vid] = ['d' => $dev, 'v' => []];
  }
  if ($landing && $s !== '' && !isset($data[$day][$vid]['s'])) { $data[$day][$vid]['s'] = $s; }
  if (count($data[$day][$vid]['v']) < 60) { $data[$day][$vid]['v'][] = [gmdate('H:i', $now + 3 * 3600), $p, $e]; }
  if (count($data) > 60) { ksort($data); $data = array_slice($data, -60, null, true); }
  return $data;
});

// Rough place and device of each arrival: the browser's time zone (for example Europe/London) and the kind of device. Nothing personal.
if ($e === 'view' && $landing) {
  $z = $_POST['z'] ?? '';
  if (!preg_match('#^[A-Za-z]+(/[A-Za-z_+-]+){1,2}$#', $z) || strlen($z) > 40) { $z = 'Unknown'; }
  update_json($dir . '/place.json', function ($data) use ($day, $z, $dev) {
    if (isset($data[$day]['tz'][$z]) || count($data[$day]['tz'] ?? []) < 60) { $data[$day]['tz'][$z] = ($data[$day]['tz'][$z] ?? 0) + 1; }
    $data[$day]['dev'][$dev] = ($data[$day]['dev'][$dev] ?? 0) + 1;
    return $data;
  });
}

update_json($dir . '/counts.json', function ($data) use ($day, $p, $e) {
  // At most 400 different pages a day (the site has about 150), so junk requests cannot grow the file without limit
  if (!isset($data[$day][$p]) && count($data[$day] ?? []) >= 400) { return $data; }
  $data[$day][$p][$e] = ($data[$day][$p][$e] ?? 0) + 1;
  return $data;
});

// Sources: one "visit" per arrival (the first page of a visit), plus the taps that visit led to.
if ($s !== '' && ($e !== 'view' || $landing)) {
  update_json($dir . '/sources.json', function ($data) use ($day, $p, $e, $s, $landing) {
    $k = $e === 'view' ? 'visit' : $e;
    $data[$day][$s][$k] = ($data[$day][$s][$k] ?? 0) + 1;
    if ($e === 'view' && $landing && (isset($data[$day][$s]['pages'][$p]) || count($data[$day][$s]['pages'] ?? []) < 200)) {
      $data[$day][$s]['pages'][$p] = ($data[$day][$s]['pages'][$p] ?? 0) + 1;
    }
    return $data;
  });
}
http_response_code(204);
