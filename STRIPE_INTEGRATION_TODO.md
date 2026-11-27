# Configuración de Stripe Checkout

El arancel existente se cobra en BOB mediante un pago único. La aplicación abre la página de pago alojada por Stripe. El webhook permite que el servidor confirme el pago aunque el estudiante cierre la página.

## Parámetros configurados

Los parámetros están en [StripeCheckoutService.php](backend/app/Services/StripeCheckoutService.php). El importe, la moneda y las rutas de retorno se generan con los datos del arancel y la configuración del entorno.

| Parámetro | Valor |
| --- | --- |
| `ui_mode` | `hosted_page` |
| `allowed_payment_method_types` | `['card']` |
| `billing_address_collection` | `auto` |
| `phone_number_collection.enabled` | `false` |
| `automatic_tax.enabled` | `false` |
| `allow_promotion_codes` | `false` |
| `submit_type` | `auto` |
| `integration_identifier` | `hosted_web_0001` |
| `origin_context` | `web` |

## Activación

1. En Stripe Workbench, registra el endpoint HTTPS `https://www.tecnoweb.org.bo/inf513/grupo01sa/proyecto2/api/pagos/stripe/webhook` para los eventos de tu cuenta. Selecciona `checkout.session.completed`, `checkout.session.expired`, `checkout.session.async_payment_succeeded` y `checkout.session.async_payment_failed`.
2. Guarda la clave del servidor en `STRIPE_SECRET` y el secreto de firma de ese endpoint en `STRIPE_WEBHOOK_SECRET`, en `~/proyecto2/backend/.env` del servidor. `STRIPE_FRONTEND_URL` ya apunta a la raíz de la aplicación de grupo01sa. La dependencia `stripe/stripe-php` ya está instalada en el servidor.
3. Para la presentación, el servidor de grupo01sa permite la clave de prueba con `STRIPE_ALLOW_TEST_KEYS=true`. Registra el webhook en el entorno de pruebas de Stripe. Usa la tarjeta de prueba `4242 4242 4242 4242`, una fecha futura y cualquier CVC de tres dígitos. Para deshabilitar la prueba después de la presentación, cambia `STRIPE_ALLOW_TEST_KEYS` a `false`.

[Pruebas en Stripe](https://docs.stripe.com/testing) · [Webhooks](https://docs.stripe.com/webhooks) · [Soporte](https://support.stripe.com) · [Stripe MCP](https://docs.stripe.com/mcp)
