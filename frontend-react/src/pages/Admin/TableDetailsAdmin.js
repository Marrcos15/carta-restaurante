import React, { useState, useEffect } from 'react';
import { Loader } from 'semantic-ui-react';
import { useParams } from 'react-router-dom';
import { forEach, size } from 'lodash';
import { ModalBasic } from "../../components/Common";
import { HeaderPage, ListOrderAdmin, AddOrderForm, PaymentDetailsAdmin } from "../../components/Admin";
import { useOrder, useTable, usePayment } from '../../hooks';
import { PAYMENT_STATUS, PAYMENT_TYPE } from '../../utils/constants';

export function TableDetailsAdmin() {
    const [reloadOrders, setReloadOrders] = useState(false);
    const [paymentData, setPaymentData] = useState(null);

    const { id } = useParams();
    const {loading, orders, getOrdersByTable, addPaymentToOrder } = useOrder();
    const { table, getTable } = useTable();
    const { createPayment, getPaymentByTable } = usePayment();

    const [showModal, setShowModal] = useState(false);
    

    useEffect(() => {
      getOrdersByTable(id, "", "ordering=-status,created_at");
    }, [id, reloadOrders])

    useEffect(()=> {getTable(id)}, [id]);

    useEffect(() => {
        (async () =>{
            const response = await getPaymentByTable(id);
            
            if(size(response) > 0) setPaymentData(response[0]);
    })()}, [reloadOrders])


    const OnReloadOrders = () => setReloadOrders((prev) => !prev);
    const openCloseModal = () => setShowModal((prev) => !prev);

    const onCreatePayment = async () => {
        const result = window.confirm('¿Estas seguro de querer generar la cuenta?');

        if(result){
            const paymentType = window.confirm('¿Se va a realizar el pago con Tarjeta?');

            const paymentData = {
                table: id,
                totalPayment: calculateTotalPayment(orders),
                paymentType: paymentType ? PAYMENT_TYPE.CARD : PAYMENT_TYPE.CASH,
                statusPayment: PAYMENT_STATUS.PENDING,
            }

            const payment = await createPayment(paymentData);

            for await (const order of orders) {
                await addPaymentToOrder(order.id, payment.id);
            }
            OnReloadOrders();
        };
    };
    
    return (
        <>
            <HeaderPage 
                title={`Mesa ${table?.number || ""}`} 
                btnTitle={ paymentData ? "Ver cuenta" : "Añadir pedido" }
                btnClick={openCloseModal}
                btnTitle2={!paymentData ? "Generar cuenta" : null }
                btnClick2={onCreatePayment}
            />
            { loading ? (
                <Loader active inline='centered'>
                    Cargando...
                </Loader>
            ) : (
                <ListOrderAdmin orders={orders} OnReloadOrders={OnReloadOrders}/>
            )}

            <ModalBasic show={showModal} onClose={openCloseModal} title="Generar pedido">
                { paymentData ? (
                    <PaymentDetailsAdmin payment={paymentData} openCloseModal={openCloseModal} orders={orders} OnReloadOrders={OnReloadOrders} />
                ): (
                <AddOrderForm idTable={id} openCloseModal={openCloseModal} OnReloadOrders={OnReloadOrders} />
                )}
            </ModalBasic>
        </>
    );
}


function calculateTotalPayment(data) {
    let totalPayment = 0;
    forEach(data, (order) => {
        totalPayment += Number(order.product_data.price)
    });

    return totalPayment.toFixed(2);
}
