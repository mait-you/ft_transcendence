import pool from "../config/db.js";
import { z } from "zod";

const uuidSchema = z.string().uuid();

async function getUsers(req, res) {
	try {
		const result = await pool.query(
			"SELECT id, intra_id, email, display_name, avatar_url, bio, user_lang, user_role, created_at, updated_at FROM users"
		);
		res.status(200).json({status: "success", message: result.rows});
	}
	catch(err) {
		console.error(err.message);
		res.status(500).json({status: "error", message: "internal server error"});
	}
}

async function getUser(req, res) {
	try {
		const parsed = uuidSchema.safeParse(req.params.id);
		if (!parsed.success) {
			return res.status(400).json({ status: "error", message: "Invalid user id" });
		}
		const id = parsed.data;
		const result = await pool.query(
			"SELECT id, intra_id, email, display_name, avatar_url, bio, user_lang, user_role, created_at, updated_at FROM users WHERE id = $1", [id]);
		if (result.rows.length === 0) {
			return res.status(404).json({status: "error", message: "user not found"});
		}
		res.status(200).json({status: "success", message: result.rows[0]});
	}
	catch(err) {
		console.error(err.message);
		res.status(500).json({status: "error", message: "internal server error"});
	}
}

export {getUsers, getUser};