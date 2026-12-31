import bcrypt from "bcrypt";
const SALT_ROUNDS = 10;

export const hashPassword = async (password) => {
  const hashedPass = await bcrypt.hash(password, SALT_ROUNDS);
  return hashedPass;
};

export const comparePassword = async (password, passHash) => {
  const isPasswordMatched = await bcrypt.compare(password, passHash);
  return isPasswordMatched;
};
