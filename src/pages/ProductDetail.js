import { useParams, Link } from 'react-router-dom';

function ProductDetail() {
  const params = useParams();

  return (
    <>
      <h1>Product Details</h1>
      <p>Product ID: {params.productId}</p>
      <p>
        <Link to="/products">Back to Products</Link>
      </p>
    </>
  );
}

export default ProductDetail;
