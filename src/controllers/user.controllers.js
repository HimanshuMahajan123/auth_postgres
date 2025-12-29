import { pool } from "../db/index.js";
import { hashPassword, comparePassword } from "../utils/hash.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/api-error.js";
import { ApiResponse } from "../utils/api-response.js";
import { compare } from "bcrypt";

//Register user
const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  const result = await pool.query(`SELECT 1 FROM users WHERE email = $1`, [
    email,
  ]);

  if (result.rows.length > 0) {
    throw new ApiError(400, "User with this email already exists");
  }

  const hashed_password = await hashPassword(password);

  const user = await pool.query(
    `INSERT INTO users(name , email , password_hash)
    VALUES ($1 , $2 , $3)
    RETURNING id , email`,
    [name, email, hashed_password]
  );

  if (!user) {
    throw new ApiError(500, "something went wrong while creating the user ");
  }

  res
    .status(201)
    .json(new ApiResponse(201, user.rows, "User registered successfully"));
});

//login user
const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ApiError(400, "Both fields are required");
  }

  const result = await pool.query(`SELECT * FROM users WHERE email = $1`, [
    email,
  ]);

  if (result.rows.length === 0) {
    throw new ApiError(401, "Invalid credentials");
  }

  const user = result.rows[0];

  const validate = await comparePassword(password, user.password_hash);
  if (!validate) {
    throw new ApiError(401, "Invalid password");
  }

  const data = {
    username: user.name,
    email: user.email,
  };

  res.status(200).json(new ApiResponse(200, data, "user logged in"));
});

//get all registered users
const getUsers = asyncHandler(async (req, res) => {
  const result = await pool.query(
    `SELECT name , email , created_at FROM users`
  );

  const users = result.rows;

  console.log(users.length);

  console.log(users);
  res
    .status(200)
    .json(new ApiResponse(200, users, "users fetched successfully"));
});

//change password(practicing update)
const changePassword = asyncHandler(async (req, res) => {
  const { email, isLoggedIn, password, newPassword } = req.body;

  if (!email || !password || !newPassword) {
    throw new ApiError(400, "All fields are necessary");
  }

  if (!isLoggedIn) {
    throw new ApiError(401, "Invalid User");
  }

  const result = await pool.query(
    `SELECT name , password_hash FROM users where email = $1`,
    [email]
  );

  if (result.rows.length === 0) {
    throw new ApiError(401, "Invalid email or password");
  }

  const user = result.rows[0];

  const validate = await comparePassword(password, user.password_hash);
  if (!validate) {
    throw new ApiError(401, "Invalid email or password");
  }

  const new_hash = await hashPassword(newPassword);

  await pool.query(
    `
    UPDATE users
    SET password_hash = $1
    WHERE email = $2
    `,
    [new_hash, email]
  );

  res.status(200).json(new ApiResponse(200, {}, "PASSWORD updated"));
});

export { registerUser, loginUser, getUsers, changePassword };
