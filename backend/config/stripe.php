<?php

return [
    'secret' => env('STRIPE_SECRET'),
    'allow_test_keys' => env('STRIPE_ALLOW_TEST_KEYS', false),
    'webhook_secret' => env('STRIPE_WEBHOOK_SECRET'),
    'frontend_url' => env('STRIPE_FRONTEND_URL', 'http://localhost:5173'),
];
