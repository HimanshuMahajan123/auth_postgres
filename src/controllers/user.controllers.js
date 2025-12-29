import { pool } from "../db/index.js";
import { hashPassword, comparePassword } from "../utils/hash.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/api-error.js";
import { ApiResponse } from "../utils/api-response.js";

//Register user
const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  const result = await pool.query(`SELECT 1 FROM users WHERE email = $1`, [
    email,
  ]);

  if (result.rows.length > 0) {
    throw new ApiError(400, "User with this email already exists");
  }

  const hashed_password = hashPassword(password);
  console.log(hashed_password);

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
const loginUser = asyncHandler(async (req, res) => {});

export { registerUser };
