import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Button, Loader } from 'semantic-ui-react';
import { map, size, forEach } from 'lodash';
import { OrderHistoryItem } from '../../components/Client';
import { ModalConfirm } from '../../components/Common';
import { useOrder, useTable, usePayment } from '../../hooks';
import { PAYMENT_TYPE, PAYMENT_STATUS } from '../../utils/constants';

export function OrdersHistory() {
    const { loading, orders, getOrdersByTable, addPaymentToOrder } = useOrder();
    const { getTableByNumber } = useTable();
    const { createPayment, getPaymentByTable } = usePayment();
    const { tableNum } = useParams();


    const [showTypePayment, setShowTypePayment] = useState(false);
    const [idTable, setIdTable] = useState(null);
    const [isRequestAccount, setIsRequestAccount] = useState(false);
    


    useEffect(() => {
      (async () => {
        const table = await getTableByNumber(tableNum);
        const idTableTemp = table[0].id;

        getOrdersByTable(idTableTemp, "", "ordering=-status,-created_at");
        setIdTable(idTableTemp);

      })()
    }, []);

    useEffect(() => {
        (async () => {
            if(idTable) {
                const response = await getPaymentByTable(idTable);
                setIsRequestAccount(response);
            }
        })()
    },[idTable])

    const onCreatePayment = async (paymentType) => {
        let totalPayment = 0;
        forEach(orders, (order) => {
            totalPayment += Number(order.product_data.price)
        })

        const paymentData = {
            table: idTable,
            totalPayment: totalPayment.toFixed(2),
            paymentType: paymentType,
            statusPayment : PAYMENT_STATUS.PENDING,
        };

        const payment = await createPayment(paymentData);

        for await (const order of orders) {
            await addPaymentToOrder(order.id, payment.id);
        }
        
        window.location.reload();

        setShowTypePayment(false);
    }
    
    return (
        <div>
            <h1> Historial de pedido </h1>
            { loading ? (
                <Loader active inline='centered'>
                    Cargando...
                </Loader>
            ): (
                <>
                { size(orders) > 0 && (
                    <Button primary fluid onClick={() => size(isRequestAccount) === 0 && setShowTypePayment(true)}>
                        {size(isRequestAccount) > 0 ? (
                            "La cuenta esta pedida"
                        ): (
                            "Pedir la cuenta"
                        )}
                    </Button>
                )}
                {map (orders, (order, index) => (
                    <OrderHistoryItem key={index} order={order} />
                ))}
                </>
            )}

            <ModalConfirm 
                title="Pagar con tarjeta o efectivo"
                show={showTypePayment}
                onCloseText="Efectivo"
                onClose={() => onCreatePayment(PAYMENT_TYPE.CASH)}
                onConfirmText="Tarjeta"
                onConfirm={() => onCreatePayment(PAYMENT_TYPE.CARD)}
            />
        </div>
    )
}
