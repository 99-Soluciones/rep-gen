/**
 * Rol del usuario "Developer": solo lo emite AuthService, con la master key
 * (solo en desarrollo) o al desarrollador de FileMaker (id_usuario 0). Los
 * permisos se deciden por este rol, nunca por el id.
 */
export const DEV_ROLE = 'dev';
