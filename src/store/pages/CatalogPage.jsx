import { Link } from "react-router-dom";

const products = [
  { id: 1, name: "Ноутбук", price: 1200 },
  { id: 2, name: "Смартфон", price: 800 },
  { id: 3, name: "Наушники", price: 150 },
];

export default function CatalogPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Каталог товаров</h1>
      <ul>
        {products.map((product) => (
          <li key={product.id} style={{ marginBottom: "10px" }}>
            {product.name} — {product.price} $
            <Link to={`/product/${product.id}`} style={{ marginLeft: "10px" }}>
              Подробнее
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
