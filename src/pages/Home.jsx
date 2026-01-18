import React from "react";
import { Link } from "react-router-dom";
import "../../Style/Home.css";
import { useState, useEffect } from "react";

function Home() {
  //JavaScript
  const [products, setProducts] = useState([]);

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // console.log('Fetching Data...')
    //create function
    const fetchData = async () => {

      try {
        const res = await fetch('https://fakestoreapi.com/products');//json string
        const data = await res.json();
        console.log(data);
        setProducts(data);
      } catch (error) {
        console.log('Error fetching data: ', error);
        //name, messsage and stack
        // setError("Something went wrong while fetching data.");
        setError(`Page កំពុងមានបញ្ហា។ សូមព្យាយាមម្តងទៀតនៅពេលក្រោយ។`);
      } finally {
        setIsLoading(false);
      }

    }

    //call function
    fetchData();

  }, []);

  if (error) {
    return <h1>{error}</h1>
  }
  if (isLoading) {
    return <h1>សូមធ្វើការរង់ចាំ...</h1>
  }
  return (
    <div>
      <div className="hero">
        <div>
          <h3>New Collection</h3>
          <h1>Luxury without Labels</h1>
          <p>Explore new-in product and best sellers</p>
          <button>View Collection</button>
        </div>
      </div>
      <div className="product">
        <div className="pro-title">
          <h2>Best Sellers</h2>
          <p>Explore our best seller products</p>
        </div>
        <div className="container">
          {products.map(pro => (
            <div className="item" key={pro.id}>
              <Link to={`/products/${pro.id}`}>
                <div className="pro-img">
                  <img
                    src={pro.image}
                    alt=""
                  />
                </div>
                <div className="pro-detail">
                  <p className="title">{pro.title}</p>
                  <p className="price">${pro.price}</p>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
