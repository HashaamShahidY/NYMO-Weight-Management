<?php
/**
 * Checks for the Book a Demo form: is the phone number right, is the email address right, and is
 * this a person? Nobody has to enter a code, and no outside account is needed.
 *
 *   Phone, email   the same rules as lib/core/contact.ts in the Next.js project (change both together),
 *                  plus whether the email's domain really receives email.
 *   Robot check    our side of lib/core/captcha.js, the same as lib/server/captcha.ts. We pick a secret
 *                  number and send its hash with a signature; the browser has to find the number again.
 *
 * nymo_enquiry() in functions.php asks all of these again, so skipping them in the browser helps nobody.
 */

if (!defined('ABSPATH')) {
	exit;
}

/* ---------------------------------------------------------------- phone and email */

/** array(e164, mobile) or an error code. UK numbers, however people write them */
function nymo_parse_phone($raw) {
	$raw = trim((string) $raw);
	if (!preg_match('~^\+?[\d\s().\-]+$~D', $raw)) {
		return 'phone_format';
	}
	$n = preg_replace('~^00~', '+', preg_replace('~[^\d+]~', '', $raw));
	if ($n === '') {
		return 'phone_format';
	}
	if ($n[0] === '+') {
		if (strpos($n, '+44') !== 0) {
			return 'phone_country';
		}
		$n = preg_replace('~^0~', '', substr($n, 3));
	} elseif ($n[0] === '0') {
		$n = substr($n, 1);
	} else {
		return 'phone_format';
	}
	if (strlen($n) === 10 && preg_match('~^(9|8[47]|70|76(?!24))~', $n)) {
		return 'phone_premium';
	}
	$mobile = (bool) preg_match('~^7([1-57-9]\d{8}|624\d{6})$~D', $n);
	if (!$mobile && !preg_match('~^(1[1-9]\d{7,8}|2[03489]\d{8}|3[0347]\d{8}|5[56]\d{8}|80[08]\d{6,7})$~D', $n)) {
		return 'phone_format';
	}
	// Ofcom keeps the first list for films and examples, so they never ring; the second is made up
	if (preg_match('~^(7700900\d{3}|1632960\d{3}|2079460\d{3}|1(13|14|15|16|17|21|31|41|51|61)4960\d{3}|1914980\d{3}|2896496\d{3}|2920180\d{3}|8081570\d{3}|3069990\d{3})$~D', $n)
		|| preg_match('~^(7(\d)\2{7,}|[12]\d(\d)\3{6,}|7123456789|7987654321|1234567890|1234567891|2012345678)$~D', $n)) {
		return 'phone_fake';
	}
	return array('+44' . $n, $mobile);
}

function nymo_valid_email($v) {
	$at     = strrpos($v, '@');
	$local  = substr($v, 0, (int) $at);
	$atom   = '[a-z0-9!#$%&\'*+/=?^_`{|}\~-]+';
	$domain = $at ? substr($v, $at + 1) : '';
	return $at && strlen($v) <= 160 && strlen($local) <= 64
		&& preg_match('~^' . $atom . '(\.' . $atom . ')*$~iD', $local)
		&& preg_match('~^([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+([a-z]{2,24}|xn--[a-z0-9-]{2,59})$~iD', $domain);
}

/** '' when the (lower-case) address looks right, or the reason it does not */
function nymo_check_email($v) {
	if (!nymo_valid_email($v) || !is_email($v)) {
		return 'email_format';
	}
	list($local, $domain) = array(substr($v, 0, strrpos($v, '@')), substr($v, strrpos($v, '@') + 1));
	// Inboxes that delete themselves, so nobody could reply
	$throwaway = array('mailinator.com', 'guerrillamail.com', 'guerrillamail.net', 'guerrillamail.org', 'sharklasers.com', 'grr.la', '10minutemail.com', '10minutemail.net', 'tempmail.com', 'temp-mail.org', 'temp-mail.io', 'tempmail.net', 'tempail.com', 'throwawaymail.com', 'yopmail.com', 'yopmail.net', 'yopmail.fr', 'getnada.com', 'nada.email', 'trashmail.com', 'trashmail.de', 'maildrop.cc', 'dispostable.com', 'fakeinbox.com', 'mintemail.com', 'mohmal.com', 'emailondeck.com', 'moakt.com', 'mytemp.email', 'spamgourmet.com', 'mailnesia.com', 'mail.tm', 'discard.email', 'tempr.email', 'burnermail.io', 'minuteinbox.com', 'inboxkitten.com', 'spam4.me', 'mailcatch.com');
	foreach ($throwaway as $d) {
		if ($domain === $d || substr($domain, -strlen('.' . $d)) === '.' . $d) {
			return 'email_temp';
		}
	}
	if (preg_match('~^(test(ing|er)?|asdf+|asdfgh\w*|qwerty|fake|none|noemail|no-?reply)\d*$~D', $local) || preg_match('~^(example\.(com|org|net|co\.uk)|test\.com|your(company|clinic)\.co\.uk)$~D', $domain)) {
		return 'email_fake';
	}
	return '';
}

/** False only when DNS clearly works here and says the domain takes no email */
function nymo_receives_email($domain) {
	if (!function_exists('checkdnsrr')) {
		return true;
	}
	$d = $domain . '.';
	if (@checkdnsrr($d, 'MX') || @checkdnsrr($d, 'A') || @checkdnsrr($d, 'AAAA')) {
		return true;
	}
	return !@checkdnsrr('google.com.', 'MX');
}

/** Checks what it is given (null = skip that one). array(phone, email) or array('errors' => ...) */
function nymo_check_contact($phone, $email) {
	$errors = array();
	$e164   = '';
	$email  = $email === null ? null : strtolower(trim((string) $email));
	if ($phone !== null) {
		$p = nymo_parse_phone($phone);
		if (is_string($p)) {
			$errors['phone'] = $p;
		} else {
			$e164 = $p[0];
		}
	}
	if ($email !== null) {
		$bad = nymo_check_email($email);
		if ($bad === '' && !nymo_receives_email(substr($email, strrpos($email, '@') + 1))) {
			$bad = 'email_domain';
		}
		if ($bad !== '') {
			$errors['email'] = $bad;
		}
	}
	return $errors ? array('errors' => $errors) : array('phone' => $e164, 'email' => (string) $email);
}

/** Spam usually puts a web link in the name; people do not */
function nymo_has_link($v) {
	return (bool) preg_match('~https?:|www\.|://|\[url|<a\s~i', (string) $v);
}

/* ---------------------------------------------------------------- "I am not a robot" */

const NYMO_CAPTCHA_MAX = 200000;

function nymo_captcha_sign($salt, $challenge) {
	return substr(hash_hmac('sha256', $salt . '|' . $challenge, wp_salt('auth') . 'nymo-captcha'), 0, 32);
}

function nymo_captcha_puzzle() {
	$salt      = bin2hex(random_bytes(8)) . '.' . (time() + 15 * MINUTE_IN_SECONDS) . '.';
	$challenge = hash('sha256', $salt . random_int(0, NYMO_CAPTCHA_MAX));
	return array('salt' => $salt, 'challenge' => $challenge, 'max' => NYMO_CAPTCHA_MAX, 'sig' => nymo_captcha_sign($salt, $challenge));
}

/** True once for each right answer that is still in time */
function nymo_captcha_solved($answer) {
	if (!is_string($answer) || !preg_match('~^([0-9a-f]{16}\.(\d{10})\.)(\d{1,6})\.([0-9a-f]{32})$~D', $answer, $m)) {
		return false;
	}
	$left = (int) $m[2] - time();
	if ($left < 0 || $left > 16 * MINUTE_IN_SECONDS || !hash_equals(nymo_captcha_sign($m[1], hash('sha256', $m[1] . $m[3])), $m[4])) {
		return false;
	}
	$key = 'nymo_cap_' . md5($m[1]);
	if (get_transient($key)) {
		return false;
	}
	set_transient($key, 1, $left + 60);
	return true;
}

/* ---------------------------------------------------------------- what the form asks */

add_action('rest_api_init', function () {
	foreach (array('check', 'captcha') as $name) {
		register_rest_route('nymo/v1', '/form/' . $name, array(
			'methods'             => 'POST',
			'callback'            => 'nymo_form_' . $name,
			'permission_callback' => '__return_true', // public form
		));
	}
});

function nymo_form_reply($status, $body) {
	$r = new WP_REST_Response($body, $status);
	$r->header('Cache-Control', 'no-store');
	return $r;
}

/** Counts a visit from this address; true once there were more than $max in ten minutes */
function nymo_too_many($name, $max) {
	$ip   = isset($_SERVER['REMOTE_ADDR']) ? sanitize_text_field(wp_unslash($_SERVER['REMOTE_ADDR'])) : '';
	$key  = 'nymo_v_' . md5($name . '|' . $ip);
	$seen = get_transient($key);
	$seen = is_array($seen) && $seen[1] > time() ? $seen : array(0, time() + 10 * MINUTE_IN_SECONDS);
	$seen[0]++;
	set_transient($key, $seen, max(1, $seen[1] - time()));
	return $seen[0] > $max;
}

function nymo_form_check(WP_REST_Request $request) {
	if (nymo_too_many('check', 60)) {
		return nymo_form_reply(429, array('ok' => false, 'error' => 'too_many'));
	}
	$p   = (array) $request->get_json_params();
	$get = function ($key) use ($p) {
		return isset($p[$key]) && is_string($p[$key]) ? substr($p[$key], 0, 200) : null;
	};
	$c = nymo_check_contact($get('phone'), $get('email'));
	return isset($c['errors']) ? nymo_form_reply(400, array('ok' => false, 'errors' => $c['errors'])) : nymo_form_reply(200, array('ok' => true));
}

function nymo_form_captcha() {
	if (nymo_too_many('captcha', 30)) {
		return nymo_form_reply(429, array('ok' => false, 'error' => 'too_many'));
	}
	return nymo_form_reply(200, array('ok' => true) + nymo_captcha_puzzle());
}

// Earlier versions of this theme could hold Twilio details for texted codes. They are no longer used
add_action('admin_init', function () {
	if (get_option('nymo_verify') !== false) {
		delete_option('nymo_verify');
	}
});
