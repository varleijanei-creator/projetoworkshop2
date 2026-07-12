-- Corrige campos NULL em auth.users que impedem login via GoTrue
UPDATE auth.users
SET
  email_change = COALESCE(email_change, ''),
  recovery_token = COALESCE(recovery_token, ''),
  email_change_token_new = COALESCE(email_change_token_new, ''),
  confirmation_token = COALESCE(confirmation_token, ''),
  email_change_token_current = COALESCE(email_change_token_current, ''),
  phone_change = COALESCE(phone_change, ''),
  phone_change_token = COALESCE(phone_change_token, ''),
  reauthentication_token = COALESCE(reauthentication_token, '')
WHERE email = 'admin@selectmoto.com.br';
