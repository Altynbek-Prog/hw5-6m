import axios from 'axios';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        axios
            .get('https://fakestoreapi.com/products')
            .then((response) => {

                setProducts(response.data);

                setLoading(false);
            });

    }, []);

    if (loading) {
        return (
            <div className="loader__wrapper">

                <div className="loader"></div>

                <h2>Loading...</h2>

            </div>
        );
    }

    return (
        <div className="home">
            <div className="products">

                {products.map((item) => (

                    <div className="card" key={item.id}>

                        <img
                            src={item.image}
                            alt=""
                        />

                        <h3>{item.title}</h3>

                        <p>{item.price}$</p>

                        <Link
                            className="open__btn"
                            to={`/product/${item.id}`}
                        >
                            Open
                        </Link>

                    </div>

                ))}

            </div>

        </div>
    );
};

export default HomePage;