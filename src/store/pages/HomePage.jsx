import { Link } from "react-router-dom";

const products = [
  { id: 1, name: "Ноутбук", price: 1200 },
  { id: 2, name: "Смартфон", price: 800 },
  { id: 3, name: "Наушники", price: 150 },
];

export default function HomePage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Каталог товаров</h1>
      <ul className="space-y-3">
        {products.map((product) => (
          <li
            key={product.id}
            className="p-4 border rounded-lg shadow-sm flex justify-between"
          >
            <div>
              <h2 className="font-semibold">{product.name}</h2>
              <p>{product.price} $</p>
            </div>
            <Link
              to={`/product/${product.id}`}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg"
            >
              Подробнее
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
