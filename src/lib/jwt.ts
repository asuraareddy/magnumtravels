import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET || "magnum_travel_tourism_secret_key_2026";

export interface TokenPayload {
  userId: string;
  username: string;
  role: "Admin" | "Editor";
}

/**
 * Signs a payload into a JWT token
 */
export function signToken(payload: TokenPayload): string {
  return jwt.sign(payload, SECRET, { expiresIn: "7d" });
}

/**
 * Verifies a JWT token and returns decoded payload, or null if invalid
 */
export function verifyToken(token: string): TokenPayload | null {
  try {
    return jwt.verify(token, SECRET) as TokenPayload;
  } catch (error) {
    return null;
  }
}
