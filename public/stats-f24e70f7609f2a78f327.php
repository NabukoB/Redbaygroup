<?php
// The visitor's own address. The site sits behind Hostinger's CDN, so REMOTE_ADDR is the CDN's server, shared by many
// visitors; the CDN adds the visitor's address as the last entry of X-Forwarded-For.
function client_addr() {
  $xff = array_map('trim', explode(',', (string)($_SERVER['HTTP_X_FORWARDED_FOR'] ?? '')));
  $last = end($xff);
  return filter_var($last, FILTER_VALIDATE_IP) ? $last : (string)($_SERVER['REMOTE_ADDR'] ?? '');
}
// Private tally page. Needs a password. Not linked anywhere; not indexed.
header('X-Robots-Tag: noindex, nofollow');
header('Cache-Control: no-store');
header('Referrer-Policy: no-referrer');
$dir = __DIR__ . '/_stats';
// The password hash is kept on the server in _stats/.passhash (blocked from the web), never in the public code.
// If that file is missing, nobody can sign in.
$PASS_HASH = trim((string)@file_get_contents($dir . '/.passhash'));
@mkdir($dir, 0755, true);
// Secret key for the sign-in cookie. Created once on the server; it is never in the code.
$keyFile = $dir . '/.key';
if (!is_file($keyFile)) { @file_put_contents($keyFile, bin2hex(random_bytes(32)), LOCK_EX); @chmod($keyFile, 0600); }
$key = trim((string)@file_get_contents($keyFile));
$sign = fn($exp) => $exp . '.' . hash_hmac('sha256', 'stats' . $exp, $key);
$ok = false;
if (isset($_COOKIE['rb_stats']) && $key !== '') {
  [$exp] = explode('.', $_COOKIE['rb_stats'] . '.', 2);
  $ok = ctype_digit($exp) && (int)$exp > time() && hash_equals($sign($exp), $_COOKIE['rb_stats']);
}
if (!$ok) {
  // Lock out guessing. 5 wrong tries in 15 minutes from one connection blocks that connection only, so a
  // stranger cannot lock the owner out. 30 wrong tries in 15 minutes from anywhere blocks everyone, as a backstop.
  // The connection is kept only as a scrambled code (not the IP address), and only for 15 minutes.
  $who = substr(hash_hmac('sha256', client_addr(), $key), 0, 16);
  $failFile = $dir . '/.fails';
  $fails = array_values(array_filter((array)json_decode((string)@file_get_contents($failFile), true), fn($f) => is_array($f) && ($f[0] ?? 0) > time() - 900));
  $mine = count(array_filter($fails, fn($f) => ($f[1] ?? '') === $who));
  $msg = '';
  if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if ($mine >= 5 || count($fails) >= 30) { $msg = 'Too many wrong tries. Wait 15 minutes.'; }
    elseif (password_verify((string)($_POST['pw'] ?? ''), $PASS_HASH)) {
      $exp = time() + 7 * 86400;
      setcookie('rb_stats', $sign($exp), ['expires' => $exp, 'path' => '/', 'secure' => true, 'httponly' => true, 'samesite' => 'Strict']);
      header('Location: ' . strtok($_SERVER['REQUEST_URI'], '?'));
      exit;
    } else { $fails[] = [time(), $who]; @file_put_contents($failFile, json_encode(array_values($fails)), LOCK_EX); sleep(2); $msg = 'Wrong password.'; }
  }
  http_response_code(401);
  echo '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Sign in</title><style>body{font-family:system-ui,sans-serif;max-width:340px;margin:20vh auto;padding:0 16px}input,button{font:inherit;padding:12px;width:100%;box-sizing:border-box;margin-top:10px}button{background:#1d1f21;color:#fff;border:0;border-radius:8px}</style></head><body><h1 style="font-size:22px">Redbay counts</h1><form method="post"><input type="password" name="pw" placeholder="Password" autofocus autocomplete="current-password"><button>Sign in</button></form><p style="color:#b00">' . htmlspecialchars($msg) . '</p></body></html>';
  exit;
}
$days = max(1, min(365, (int)($_GET['days'] ?? 30)));
$data = json_decode(@file_get_contents(__DIR__ . '/_stats/counts.json') ?: '[]', true) ?: [];
$from = gmdate('Y-m-d', time() + 3 * 3600 - ($days - 1) * 86400);
$pages = []; $byDay = []; $tot = ['view' => 0, 'whatsapp' => 0, 'call' => 0, 'calc' => 0, 'form' => 0];
foreach ($data as $day => $paths) {
  if ($day < $from) continue;
  foreach ($paths as $p => $c) {
    foreach ($tot as $k => $_) {
      $n = (int)($c[$k] ?? 0);
      $pages[$p][$k] = ($pages[$p][$k] ?? 0) + $n;
      $byDay[$day][$k] = ($byDay[$day][$k] ?? 0) + $n;
      $tot[$k] += $n;
    }
  }
}
// Where visits came from (recorded from 23 Nov 2026)
$srcData = json_decode(@file_get_contents(__DIR__ . '/_stats/sources.json') ?: '[]', true) ?: [];
$names = ['facebook' => 'Facebook', 'instagram' => 'Instagram', 'google' => 'Google', 'other-search' => 'Other search engines', 'whatsapp' => 'WhatsApp (tagged links)', 'tiktok' => 'TikTok', 'x' => 'X (Twitter)', 'linkedin' => 'LinkedIn', 'other-site' => 'Other websites', 'direct' => 'Direct, WhatsApp chats or unknown'];
$src = [];
foreach ($srcData as $day => $byS) {
  if ($day < $from) continue;
  foreach ($byS as $s => $c) {
    foreach (['visit', 'whatsapp', 'call'] as $k) { $src[$s][$k] = ($src[$s][$k] ?? 0) + (int)($c[$k] ?? 0); }
    foreach (($c['pages'] ?? []) as $p => $n) { $src[$s]['pages'][$p] = ($src[$s]['pages'][$p] ?? 0) + (int)$n; }
  }
}
// Where visitors are and what they use (recorded from 25 Nov 2026), from the browser time zone
$placeData = json_decode(@file_get_contents(__DIR__ . '/_stats/place.json') ?: '[]', true) ?: [];
$known = ['Africa/Nairobi' => 'Kenya', 'Europe/London' => 'United Kingdom', 'America/New_York' => 'USA', 'America/Chicago' => 'USA', 'America/Denver' => 'USA', 'America/Los_Angeles' => 'USA', 'America/Phoenix' => 'USA', 'America/Anchorage' => 'USA', 'America/Toronto' => 'Canada', 'America/Vancouver' => 'Canada', 'America/Edmonton' => 'Canada', 'America/Winnipeg' => 'Canada', 'Africa/Johannesburg' => 'South Africa', 'Africa/Kampala' => 'Uganda', 'Africa/Dar_es_Salaam' => 'Tanzania', 'Africa/Lagos' => 'Nigeria', 'Asia/Dubai' => 'United Arab Emirates', 'Asia/Qatar' => 'Qatar', 'Asia/Riyadh' => 'Saudi Arabia', 'Europe/Berlin' => 'Germany', 'Europe/Paris' => 'France', 'Europe/Dublin' => 'Ireland', 'Europe/Amsterdam' => 'Netherlands', 'Europe/Stockholm' => 'Sweden', 'Asia/Kolkata' => 'India', 'Asia/Singapore' => 'Singapore'];
$place = []; $dev = []; $placeTotal = 0;
foreach ($placeData as $day => $c) {
  if ($day < $from) continue;
  foreach (($c['tz'] ?? []) as $z => $n) {
    $label = $known[$z] ?? (strpos($z, 'Australia/') === 0 ? 'Australia' : ($z === 'Unknown' ? 'Unknown' : 'Other (' . $z . ')'));
    $place[$label] = ($place[$label] ?? 0) + (int)$n; $placeTotal += (int)$n;
  }
  foreach (($c['dev'] ?? []) as $d => $n) { $dev[$d] = ($dev[$d] ?? 0) + (int)$n; }
}
arsort($place); arsort($dev);
$abroad = $placeTotal - ($place['Kenya'] ?? 0) - ($place['Unknown'] ?? 0);
uasort($src, fn($a, $b) => ($b['visit'] ?? 0) <=> ($a['visit'] ?? 0));
uasort($pages, fn($a, $b) => (($b['whatsapp'] ?? 0) + ($b['call'] ?? 0)) <=> (($a['whatsapp'] ?? 0) + ($a['call'] ?? 0)) ?: ($b['view'] ?? 0) <=> ($a['view'] ?? 0));
krsort($byDay);
$h = fn($s) => htmlspecialchars((string)$s, ENT_QUOTES);
?><!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Redbay site counts</title>
<style>body{font-family:system-ui,sans-serif;margin:0;padding:24px 16px;color:#1d1f21;background:#fff;max-width:900px;margin:auto}h1{font-size:24px}table{width:100%;border-collapse:collapse;margin:12px 0 32px;font-size:15px}th,td{text-align:left;padding:8px 6px;border-bottom:1px solid #e6e6e3}td.n,th.n{text-align:right}.k{display:flex;gap:12px;flex-wrap:wrap}.k div{background:#f4f4f2;border-radius:14px;padding:14px 18px;min-width:120px}.k b{display:block;font-size:28px}a{color:#1d1f21}</style></head><body>
<h1>Website counts, last <?= $days ?> days</h1>
<p style="color:#6b6e72;font-size:14px">Don't want your own visits counted? Open any page of the site once on each of your devices with <b>?notrack=1</b> on the end (for example redbaygroup.co.ke/?notrack=1). That browser stops counting. Use <b>?notrack=0</b> to switch it back on. Past visits stay in the totals.</p>
<p><a href="?days=7">7 days</a> · <a href="?days=30">30 days</a> · <a href="?days=90">90 days</a> · <a href="?days=365">1 year</a></p>
<div class="k"><div><b><?= $tot['view'] ?></b>Page views</div><div><b><?= $tot['whatsapp'] ?></b>WhatsApp taps</div><div><b><?= $tot['call'] ?></b>Call taps</div><div><b><?= $tot['calc'] ?></b>Calculator uses</div><div><b><?= $tot['form'] ?></b>Forms sent</div></div>
<h2>Where visitors came from</h2>
<?php if (!$src): ?><p>No source data yet. Recording started on 23 Nov 2026.</p><?php else: ?>
<table><tr><th>Source</th><th class="n">Visits</th><th class="n">WhatsApp</th><th class="n">Calls</th></tr>
<?php foreach ($src as $s => $c): $pg = $c['pages'] ?? []; arsort($pg); $top = array_slice($pg, 0, 5, true); ?><tr><td><b><?= $h($names[$s] ?? $s) ?></b><?php if ($top): ?><br><span style="color:#6b6e72;font-size:13px">Landed on: <?php $i = 0; foreach ($top as $p => $n): ?><?= $i++ ? ', ' : '' ?><?= $h($p) ?> (<?= (int)$n ?>)<?php endforeach; ?></span><?php endif; ?></td><td class="n"><?= (int)($c['visit'] ?? 0) ?></td><td class="n"><?= (int)($c['whatsapp'] ?? 0) ?></td><td class="n"><?= (int)($c['call'] ?? 0) ?></td></tr><?php endforeach; ?>
</table><?php endif; ?>
<p style="color:#6b6e72;font-size:14px;margin-top:-20px">A visit is one person arriving on the site; it may cover several pages. WhatsApp chats don't say where a link came from, so add <b>?src=wa</b> to links you share there (for example redbaygroup.co.ke/projects/?src=wa).</p>
<h2>Where visitors are, and what they use</h2>
<?php if (!$place): ?><p>No data yet. Recording started on 25 Nov 2026.</p><?php else: ?>
<p style="color:#6b6e72;font-size:14px">Based on each visitor's browser time zone, so it is a good guide, not exact. Visitors outside Kenya: <b><?= $abroad ?></b> of <?= $placeTotal ?> visits.</p>
<table><tr><th>Place</th><th class="n">Visits</th></tr><?php foreach ($place as $l => $n): ?><tr><td><?= $h($l) ?></td><td class="n"><?= (int)$n ?></td></tr><?php endforeach; ?></table>
<table><tr><th>Device</th><th class="n">Visits</th></tr><?php foreach ($dev as $d => $n): ?><tr><td><?= $h(ucfirst($d)) ?></td><td class="n"><?= (int)$n ?></td></tr><?php endforeach; ?></table>
<?php endif; ?>
<?php
$inq = @json_decode(@file_get_contents(__DIR__ . '/_stats/inquiries.json'), true);
if (is_array($inq) && count($inq)) { echo '<h2>Enquiries from the form (latest first)</h2><table><tr><th>When</th><th>Project</th><th>Site</th><th>Contact</th><th>Details</th></tr>'; foreach (array_slice(array_reverse($inq), 0, 30) as $r) { echo '<tr><td>' . htmlspecialchars($r['when'] ?? '') . '</td><td>' . htmlspecialchars($r['type'] ?? '') . '</td><td>' . htmlspecialchars($r['location'] ?? '') . '</td><td>' . htmlspecialchars(trim(($r['name'] ?? '') . ' ' . ($r['phone'] ?? '') . ' ' . ($r['email'] ?? ''))) . '</td><td>' . htmlspecialchars(mb_substr($r['details'] ?? '', 0, 200)) . '</td></tr>'; } echo '</table>'; }
?>
<?php
// Visitor paths: what each visitor opened, in order (recorded from 13 Dec 2026). Last 7 days at most, newest first.
$pathData = json_decode(@file_get_contents(__DIR__ . '/_stats/paths.json') ?: '[]', true) ?: [];
krsort($pathData);
$pathFrom = max($from, gmdate('Y-m-d', time() + 3 * 3600 - 6 * 86400));
$visitors = [];
foreach ($pathData as $day => $byV) {
  if ($day < $pathFrom) continue;
  foreach ($byV as $v) { if (is_array($v) && !empty($v['v'])) { $v['day'] = $day; $visitors[] = $v; } }
}
usort($visitors, fn($a, $b) => strcmp($b['day'] . end($b['v'])[0], $a['day'] . end($a['v'])[0]));
$deep = array_values(array_filter($visitors, fn($v) => count(array_filter($v['v'], fn($x) => $x[2] === 'view')) >= 3 || count(array_filter($v['v'], fn($x) => $x[2] !== 'view'))));
?>
<h2>Visitor paths</h2>
<?php if (!$visitors): ?><p>No paths yet. Recording started on 13 Dec 2026.</p><?php else: ?>
<p style="color:#6b6e72;font-size:14px">Each visitor's pages in order, for the last 7 days at most. Shown: the <?= count($deep) ?> visitors who opened 3 or more pages or tapped, out of <?= count($visitors) ?>. A visitor is a code that changes every day, so the same person on two days shows as two visitors.</p>
<table><tr><th>When</th><th>Came from</th><th>Pages, in order</th></tr>
<?php foreach (array_slice($deep, 0, 100) as $v): $views = count(array_filter($v['v'], fn($x) => $x[2] === 'view')); ?><tr><td style="white-space:nowrap;vertical-align:top"><?= $h($v['day']) ?><br><?= $h($v['v'][0][0]) ?>–<?= $h(end($v['v'])[0]) ?><br><span style="color:#6b6e72;font-size:13px"><?= $h(ucfirst($v['d'] ?? '')) ?>, <?= $views ?> pages</span></td><td style="vertical-align:top"><?= $h($names[$v['s'] ?? ''] ?? 'Unknown') ?></td><td style="font-size:14px"><?php foreach ($v['v'] as $i => $x): ?><?= $i ? ' → ' : '' ?><?php if ($x[2] === 'view'): ?><?= $h($x[1]) ?><?php else: ?><b style="color:#0a7d34"><?= $x[2] === 'call' ? 'CALL' : 'WHATSAPP' ?> TAP</b><?php endif; ?><?php endforeach; ?></td></tr><?php endforeach; ?>
</table><?php endif; ?>
<h2>By page</h2><table><tr><th>Page</th><th class="n">Views</th><th class="n">WhatsApp</th><th class="n">Calls</th></tr>
<?php foreach ($pages as $p => $c): ?><tr><td><a href="<?= $h($p) ?>"><?= $h($p) ?></a></td><td class="n"><?= (int)($c['view'] ?? 0) ?></td><td class="n"><?= (int)($c['whatsapp'] ?? 0) ?></td><td class="n"><?= (int)($c['call'] ?? 0) ?></td></tr><?php endforeach; ?>
</table><h2>By day</h2><table><tr><th>Day</th><th class="n">Views</th><th class="n">WhatsApp</th><th class="n">Calls</th></tr>
<?php foreach ($byDay as $d => $c): ?><tr><td><?= $h($d) ?></td><td class="n"><?= (int)($c['view'] ?? 0) ?></td><td class="n"><?= (int)($c['whatsapp'] ?? 0) ?></td><td class="n"><?= (int)($c['call'] ?? 0) ?></td></tr><?php endforeach; ?>
</table><p style="color:#6b6e72;font-size:14px">No cookies, no IP addresses, no names. Taps are counted when someone presses a WhatsApp or Call button; not every tap becomes a message.</p></body></html>
