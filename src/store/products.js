const base = import.meta.env.BASE_URL;

const products = [
  { id: 'aloe',     name: 'Aloe Vera',     price: 9.99,  category: 'Succulents', img: `${base}images/aloe.jpg` },
  { id: 'snake',    name: 'Snake Plant',   price: 14.99, category: 'Low Light',  img: `${base}images/snake.jpg` },
  { id: 'pothos',   name: 'Golden Pothos', price: 12.49, category: 'Trailing',   img: `${base}images/pothos.jpg` },
  { id: 'monstera', name: 'Monstera',      price: 24.99, category: 'Statement',  img: `${base}images/monstera.jpg` },
  { id: 'zz',       name: 'ZZ Plant',      price: 18.99, category: 'Low Light',  img: `${base}images/zz.jpg` },
  { id: 'lily',     name: 'Peace Lily',    price: 15.49, category: 'Flowering',  img: `${base}images/peace-lily.jpg` },
];

export default products;