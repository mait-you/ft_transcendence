import pool from "../config/db.js";

async function getCategories(req, res) {
	try {
		const result = await pool.query("SELECT id, categorie_name, categorie_desc FROM categories");
		res.status(200).json({status: "success", message: result.rows});
	}
	catch(err) {
		console.error(err.message);
		res.status(500).json({status: "error", message: "internal server error"});
	}
};

export default getCategories;