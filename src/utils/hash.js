import bcrypt from "bcrypt";

export const hassPassword = (password) => {
  bcrypt.hash(password, 10);
};

export const comparePassword = (password, hashed_pass) => {
  bcrypt.compare(password, hashed_pass);
};
