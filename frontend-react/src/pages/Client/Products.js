import React, { useState, useEffect } from 'react';
import { Loader } from 'semantic-ui-react';
import { useParams, Link } from "react-router-dom";
import { ListProducts } from '../../components/Client/';
import { useProduct } from '../../hooks';

export function Products() {
    const { tableNum, idCategory } = useParams();
    const { loading, products, getProductsByCategory } =  useProduct();

    useEffect(() => { getProductsByCategory(idCategory) },[idCategory]);

    return (
        <div>
            <Link to={`/client/${tableNum}`} > Volver a categorias </Link>
            { loading ? (
                <Loader inline='centered' active>
                    Cargando ...
                </Loader>
            ) : (
                <ListProducts products={products} />
            )}
        </div>
    )
}
