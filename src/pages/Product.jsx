import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Product.css";

function Product() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        const data = await res.json();
        setProducts(data);
      } catch (e) {
        setError("Failed to load products");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <p style={{textAlign:"center"}}>Loading...</p>;
  if (error) return <p style={{color:"red", textAlign:"center"}}>{error}</p>;

  return (
    <div className="products-wrapper">
      <h2 className="products-title">ALL PRODUCTS</h2>

      <div className="products-grid">
        {products.map((item) => (
          <div 
            className="product-card" 
            key={item.id}
            onClick={() => navigate(`/products/${item.id}`)}
          >
            <img src={item.image} alt={item.title} />

            <div className="product-info">
              <p className="product-title">{item.title}</p>
              <p className="product-price">${item.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Product;
