import { hash, compare } from "bcryptjs";
import { sign, verify } from "jsonwebtoken";

// hash password
export const hashPassword = async (password: string) => {
  const hashedPassword = await hash(password, 12);
  return hashedPassword;
};

// generate token
export const generateToken = (data: {
  userId: string;
  tokenVersion: number;
}) => {
  return sign(data, process.env.JWT_SECRET!, {
    algorithm: "HS256",
    expiresIn: "24h",
  });
};


// verify password
export const verifyPassword = async (
  password: string,
  hashedPassword: string
) => {
  const isVerified = await compare(password, hashedPassword);
  return isVerified;
};

// verify token
export const verifyToken = (token: string) => {
  try {
    const result = verify(token, process.env.JWT_SECRET!);
    if (typeof result === "string") return false;

    return result;
  } catch {
    return false;
  }
};
