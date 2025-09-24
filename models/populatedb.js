const { Client } = require("pg");
require("dotenv").config();

const slugify = (name) => {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");
};

const fetchMenShoes = async () => {
  try {
    const res = await fetch(
      "https://dummyjson.com/products/category/mens-shoes"
    );
    if (res.status >= 400) {
      throw new Error("Bad response from server");
    }
    const data = await res.json();
    const products = data.products;
    products.forEach((item) => {
      item.slug = slugify(item.title);
    });
    return products;
  } catch (err) {
    console.error(err);
    return [];
  }
};

const fetchWomenShoes = async () => {
  try {
    const res = await fetch(
      "https://dummyjson.com/products/category/womens-shoes"
    );
    if (res.status >= 400) {
      throw new Error("Bad response from server");
    }
    const data = await res.json();
    const products = data.products;
    products.forEach((item) => {
      item.slug = slugify(item.title);
    });
    return products;
  } catch (err) {
    console.error(err);
    return [];
  }
};

const fetchMenShirts = async () => {
  try {
    const res = await fetch(
      "https://dummyjson.com/products/category/mens-shirts"
    );
    if (res.status >= 400) {
      throw new Error("Bad response from server");
    }
    const data = await res.json();
    const products = data.products;
    products.forEach((item) => {
      item.slug = slugify(item.title);
    });
    return products;
  } catch (err) {
    console.error(err);
    return [];
  }
};

const fetchTops = async () => {
  try {
    const res = await fetch("https://dummyjson.com/products/category/tops");
    if (res.status >= 400) {
      throw new Error("Bad response from server");
    }
    const data = await res.json();
    const products = data.products;
    products.forEach((item) => {
      item.slug = slugify(item.title);
    });
    return products;
  } catch (err) {
    console.error(err);
    return [];
  }
};

const fetchDresses = async () => {
  try {
    const res = await fetch(
      "https://dummyjson.com/products/category/womens-dresses"
    );
    if (res.status >= 400) {
      throw new Error("Bad response from server");
    }
    const data = await res.json();
    const products = data.products;
    products.forEach((item) => {
      item.slug = slugify(item.title);
    });
    return products;
  } catch (err) {
    console.error(err);
    return [];
  }
};

const fetchData = async () => {
  const menShoes = await fetchMenShoes();
  const womenShoes = await fetchWomenShoes();
  const menShirts = await fetchMenShirts();
  const tops = await fetchTops();
  const dresses = await fetchDresses();

  const merged = [
    ...new Set([...menShoes, ...womenShoes, ...menShirts, ...tops, ...dresses]),
  ];
  return merged;
};

const createTableSql = `
CREATE TABLE IF NOT EXISTS products (id SERIAL PRIMARY KEY, name VARCHAR(255), description TEXT, price NUMERIC(10, 2), category VARCHAR(100), images TEXT[], slug VARCHAR(255) UNIQUE);`;

const insertSql = `
INSERT INTO products (name, description, price, category, images, slug) VALUES ($1, $2, $3, $4, $5, $6)`;

const main = async () => {
  console.log("Populating database...");
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
  });
  const data = await fetchData();
  await client.connect();
  await client.query(createTableSql);
  for (const item of data) {
    await client.query(insertSql, [
      item.title,
      item.description,
      item.price,
      item.category,
      item.images,
      item.slug,
    ]);
  }
  await client.end();
  console.log("Database populated!");
};

main();
