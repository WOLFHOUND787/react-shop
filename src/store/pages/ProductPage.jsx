import { useParams, Link } from "react-router-dom";

const products = [
  { id: 1, name: "Ноутбук", price: 1200, description: "Мощный игровой ноутбук" },
  { id: 2, name: "Смартфон", price: 800, description: "Флагманский смартфон" },
  { id: 3, name: "Наушники", price: 150, description: "Беспроводные наушники" },
];

export default function ProductPage({ addToCart }) {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return <p className="p-6">Товар не найден</p>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-2">{product.name}</h1>
      <p className="text-lg mb-2">{product.description}</p>
      <p className="text-xl font-semibold mb-4">{product.price} $</p>
      <button
        onClick={() => addToCart(product)}
        className="px-4 py-2 bg-green-600 text-white rounded-lg mr-4"
      >
        Добавить в корзину
      </button>
      <Link to="/" className="text-blue-600 underline">
        Вернуться в каталог
      </Link>
    </div>
  );
}
