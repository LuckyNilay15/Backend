const fs = require('fs');
const file = 'product.json';

function load() {
  if (!fs.existsSync(file)) {
    console.log(`${file} not found, creating a new empty file.`);
    fs.writeFileSync(file, '[]');
  }
  console.log('Starting load() method...');
  const data = fs.readFileSync(file, 'utf8');
  return JSON.parse(data);
}

function writeProduct(name, city) {
  console.log('Starting writeProduct() method...');
  const products = load();
  products.push({ name, city });
  fs.writeFileSync(file, JSON.stringify(products, null, 2));
}

module.exports = {
  load,
  writeProduct
};
