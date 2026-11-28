/**
 * Shape of the user object attached to the request by JwtAuthGuard / JwtStrategy.
 */
export interface AuthenticatedUser {
  id: string;
  email: string;
  role: string;
}

/**
 * Payload encoded in the access and refresh JWTs.
 */
export interface JwtPayload {
  sub: string;
  email: string;
  role: string;
}
