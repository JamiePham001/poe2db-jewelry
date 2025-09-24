const pool = require("./pool");

// caching
let productsCache = null;
let lastFetch = null;
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

const clearCache = () => {
  productsCache = null;
  lastFetch = null;
};

const getAllProducts = async () => {
  if (productsCache && lastFetch && Date.now() - lastFetch < CACHE_DURATION) {
    return productsCache;
  }
  const res = await pool.query("SELECT * FROM products");
  productsCache = res.rows;
  lastFetch = Date.now();
  return res.rows;
};

const getEachProductType = async () => {
  const res = await pool.query("SELECT DISTINCT on (category) * FROM products");
  return res.rows;
};

const getAllShoes = async () => {
  const res = await pool.query(
    "SELECT * FROM products WHERE category = 'mens-shoes' OR category = 'womens-shoes'"
  );
  return res.rows;
};

const getMensWear = async () => {
  const res = await pool.query(
    "SELECT * FROM products WHERE category ILIKE 'men%'"
  );
  return res.rows;
};

const getWomensWear = async () => {
  const res = await pool.query(
    "SELECT * FROM products WHERE category ILIKE 'women%' OR category = 'tops'"
  );
  return res.rows;
};

const updateProduct = async (slug, updatedFields) => {
  const setClause = Object.keys(updatedFields)
    .map((key, index) => `${key} = $${index + 2}`)
    .join(", ");
  const values = [slug, ...Object.values(updatedFields)];
  const query = `UPDATE products SET ${setClause} WHERE slug = $1 RETURNING *`;
  await pool.query(query, values);
  clearCache();
};

const deleteProduct = async (slug) => {
  const query = "DELETE FROM products WHERE slug = $1";
  await pool.query(query, [slug]);
  clearCache();
};

const getAllCatgories = async () => {
  const res = await pool.query("SELECT DISTINCT category FROM products");
  return res.rows.map((row) => row.category);
};

module.exports = {
  getAllProducts,
  getEachProductType,
  getAllShoes,
  getMensWear,
  getWomensWear,
  updateProduct,
  deleteProduct,
  getAllCatgories,
};
