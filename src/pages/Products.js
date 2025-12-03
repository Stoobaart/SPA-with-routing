import { Link } from 'react-router-dom';

const PRODUCTS = [
  {
    id: 'p1',
    name: 'Wireless Headphones',
    price: 79.99,
    description: 'High-quality wireless headphones with noise cancellation'
  },
  {
    id: 'p2',
    name: 'Smart Watch',
    price: 249.99,
    description: 'Feature-rich smartwatch with fitness tracking'
  },
  {
    id: 'p3',
    name: 'Laptop Stand',
    price: 39.99,
    description: 'Ergonomic adjustable laptop stand for better posture'
  }
];

function Products() {
  return (
    <>
      <h1>The Products Page</h1>
      <ul>
        {PRODUCTS.map((product) => (
          <li key={product.id}>
            <Link to={`/products/${product.id}`}>
              <h2>{product.name}</h2>
              <p>{product.description}</p>
              <p>${product.price}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

export default Products;