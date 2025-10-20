import React, { useState, useEffect } from 'react';
import { Image, Button, Icon } from 'semantic-ui-react';
import { map, forEach } from 'lodash';
import { toast } from "react-toastify";
import { useParams, useNavigate } from 'react-router-dom';
import { removeProductCartApi, cleanProductCartApi } from '../../../api/cart';
import { useOrder, useTable } from "../../../hooks";
import "./ListProductsCart.scss";

export function ListProductsCart(props) {
    const { products, onReloadCart } = props;
    const { tableNum } = useParams();
    const navigate = useNavigate();
    const [total, setTotal] = useState(0);
    const { addOrderToTable } = useOrder();
    const { getTableByNumber } = useTable();
    
    useEffect(() => {
      let totalTemp = 0;
      forEach(products, (product) => {
        totalTemp += Number(product.price);
      })

      setTotal(totalTemp.toFixed(2));

    },[products]);

    const removeProduct = (index) => {
      removeProductCartApi(index);
      onReloadCart();
      toast.warning("Producto eliminado del carrito");
    };

    const createOrder = async () => {
      const tableData = await getTableByNumber(tableNum);

      for await (const product of products) {
        await addOrderToTable(tableData[0].id, product.id);
      }

      cleanProductCartApi();
      navigate(`/client/${tableNum}/orders`);
    };

    return (
      <div className='list-product-cart'>
        { map( products, (product, index) => (
          <div key={index} className='list-product-cart__product'>
            <div>
              <Image src={product.image} avatar />
              <span> {product.title} </span>
            </div>
            <span> {product.price} € </span>
            <Icon name='close' onClick={() => removeProduct(index)}/>
          </div>
        ))}

        <Button primary fluid onClick={createOrder}>
          Realizar pedido ({total} €)
        </Button>
      </div>
    )
}
