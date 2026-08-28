import pool from "../config/db.js";

async function getUsers(req, res) {
	try {
		const result = await pool.query(
			"SELECT id, intra_id, email, display_name, avatar_url, bio, user_lang, user_role, created_at, updated_at FROM users"
		);
		res.status(200).json({status: "success", message: result.rows});
	}
	catch(err) {
		console.log(err.message);
		res.status(500).json({status: "error", message: "internal server error"});
	}
}

async function getUser(req, res) {
	try {
		const { id } = req.params;
		const result = await pool.query(
			"SELECT id, intra_id, email, display_name, avatar_url, bio, user_lang, user_role, created_at, updated_at FROM users WHERE id = $1", [id]);
		if (result.rows.length === 0) {
			return res.status(404).json({status: "error", message: "user not found"});
		}
		res.status(200).json({status: "success", message: result.rows[0]});
	}
	catch(err) {
		console.log(err.message);
		res.status(500).json({status: "error", message: "internal server error"});
	}
}

export {getUsers, getUser};