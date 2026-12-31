export async function getProductsData() {
  const response = await fetch("https://dummyjson.com/products");

  if (!response.ok) throw new Error(`HTTP ERROR | STATUS : ${response.status}`);
  const data = await response.json();

  return data;
}

export async function getCategory() {
  const response = await fetch("https://dummyjson.com/products/categories");
  if (!response.ok) throw new Error(`HTTP ERROR | STATUS : ${response.status}`);
  const data = await response.json();

  return data;
}
