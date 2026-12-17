<?php

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

return array_merge(
	require_once __DIR__ . '/definitions/defaults.php',
	// pro examples
	require_once __DIR__ . '/definitions/pro-vertical.php'
);

