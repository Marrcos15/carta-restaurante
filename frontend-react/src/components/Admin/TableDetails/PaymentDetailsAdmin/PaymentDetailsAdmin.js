import React from 'react';
import { Table, Button, Icon } from 'semantic-ui-react';
import { usePayment, useOrder } from '../../../../hooks';
import "./PaymentDetailsAdmin.scss";

export function PaymentDetailsAdmin(props) {
    const { payment, orders, openCloseModal, OnReloadOrders } = props;
    const { closePayment } = usePayment();
    const { closeOrder } = useOrder();

    const onCloseTable = async () => {
        const result = window.confirm("¿Se ha completado el pago y podemos cerrar la mesa?");
        if (result) {
            await closePayment(payment.id);
            
            for await (const order of orders) {
                await closeOrder(order.id);
            }
            OnReloadOrders();
            openCloseModal();
        }
        
    };

    return (
        <div className='payment-detail-admin'>
            <Table striped>
                <Table.Body>
                    <Table.Row>
                        <Table.Cell> Mesa: </Table.Cell>
                        <Table.Cell> { payment.table_data.number } </Table.Cell>
                    </Table.Row>
                    <Table.Row>
                        <Table.Cell> Total: </Table.Cell>
                        <Table.Cell>{ payment.totalPayment } € </Table.Cell>
                    </Table.Row>
                    <Table.Row>
                        <Table.Cell> Forma de pago: </Table.Cell>
                        <Table.Cell> 
                            {payment.paymentType === "CARD" ? (
                                <Icon name='credit card outline'/>
                            ): (
                                <Icon name='money bill alternate outline' />
                            )} 
                        </Table.Cell>
                    </Table.Row>
                </Table.Body>
            </Table>

            <Button primary fluid onClick={onCloseTable} >
                Marcar como pagado y cerrar mesa
            </Button>
        </div>
    )
}
