import React, { useState, useEffect } from 'react';
import { Loader, Button } from 'semantic-ui-react';
import { size } from 'lodash';
import { Link, useParams } from 'react-router-dom';
import { useProduct } from '../../hooks';
import { getProductsCart } from "../../api/cart";
import { ListProductsCart } from "../../components/Client";

export function Cart() {
    const { getProductById } = useProduct();
    const [products, setProducts] = useState(null);
    const [reloadCart, setReloadCart] = useState(false);

    const { tableNum } = useParams();


    useEffect(() => {
        (async () => {
            const idProductsCart =  getProductsCart();

            const productsArray = [];
            for await (const idProduct of idProductsCart){
                const response = await getProductById(idProduct);
                productsArray.push(response);
            }
            setProducts(productsArray);
        })()
    }, [reloadCart]);

    const onReloadCart = () => setReloadCart((prev) => !prev);


    return (
        <div>
            {!products ? (
                <Loader active inline='centered'> Cargando...</Loader>
            ) : size(products) < 1 ? (
                <div style={{ textAlign: "center" }}>
                    <p> Tu carrito está vaccio </p>
                    <Link to={`/client/${tableNum}/orders`}>
                        <Button primary fluid>Ver pedidos</Button>
                    </Link>
                </div>
            ) : (
                <ListProductsCart products={products} onReloadCart={onReloadCart}/>
            )}
        </div>
    )
}
