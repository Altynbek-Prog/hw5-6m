import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const DetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    const timer = setTimeout(() => {
      axios.get(`https://fakestoreapi.com/products/${id}`)
        .then(res => {
          setProduct(res.data);
          setLoading(false);
        });
    }, 2000); 

    return () => clearTimeout(timer);
  }, [id]);

  if (loading) return <div className="loader"></div>;

  return (
    <div className="detail">
      <button onClick={() => navigate("/")}>
        Go Home
      </button>

      <h1>{product.title}</h1>
      <img src={product.image} width="200" />
      <p>{product.description}</p>
      <h3>${product.price}</h3>
    </div>
  );
};

export default DetailPage;