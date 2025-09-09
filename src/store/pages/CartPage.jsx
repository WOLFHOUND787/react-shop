import { Link } from "react-router-dom";

export default function CartPage({ cart, removeFromCart }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Корзина</h1>

      {cart.length === 0 ? (
        <p>Корзина пуста</p>
      ) : (
        <ul className="space-y-3">
          {cart.map((item, index) => (
            <li
              key={index}
              className="p-4 border rounded-lg shadow-sm flex justify-between"
            >
              <div>
                <h2 className="font-semibold">{item.name}</h2>
                <p>{item.price} $</p>
              </div>
              <button
                onClick={() => removeFromCart(index)}
                className="px-3 py-1 bg-red-600 text-white rounded-lg"
              >
                Удалить
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-6 text-lg font-semibold">
        Итого: {total} $
      </div>

      <Link to="/" className="text-blue-600 underline mt-4 block">
        Вернуться в каталог
      </Link>
    </div>
  );
}
