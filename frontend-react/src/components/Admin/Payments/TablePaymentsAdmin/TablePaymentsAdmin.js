import React, {useState} from 'react';
import { Table, Button, Icon } from 'semantic-ui-react';
import { map } from 'lodash';
import moment from 'moment';
import { ModalBasic } from "../../../Common";
import { PaymentProductListAdmin } from "../";
import "./TablePaymentsAdmin.scss";
import { PAYMENT_TYPE } from '../../../../utils/constants';

export function TablePaymentsAdmin(props) {
    const { payments } = props;
    const [showModal, setShowModal] = useState(false);
    const [titleModal, setTitleModal] = useState(null);
    const [contentModal, setContentModal] = useState(null);

    const getIconPaymentType = (key) => {
        if (key === PAYMENT_TYPE.CARD) return "credit card outline";
        if (key === PAYMENT_TYPE.CASH) return "money bill alternate outline";
        return null;
    }

    const openCloseModal = () => setShowModal((prev) => !prev);

    const showDetails = (payment) => {
        setTitleModal(`Detalles del pedido ${payment.id}`);
        setContentModal(<PaymentProductListAdmin payment={payment} />);
        openCloseModal();
    }

    return (
        <>
        <Table className='table-payments-admin'>
            <Table.Header>
                <Table.Row>
                    <Table.HeaderCell> ID </Table.HeaderCell>
                    <Table.HeaderCell> Mesa </Table.HeaderCell>
                    <Table.HeaderCell> Total </Table.HeaderCell>
                    <Table.HeaderCell> Tipo de pago </Table.HeaderCell>
                    <Table.HeaderCell> Fecha </Table.HeaderCell>
                    <Table.HeaderCell></Table.HeaderCell>
                </Table.Row>
            </Table.Header>

            <Table.Body>
                {map( payments, (payment, index) => (
                    <Table.Row key={index}>
                        <Table.Cell>{payment.id}</Table.Cell>
                        <Table.Cell>{payment.table_data.number}</Table.Cell>
                        <Table.Cell>{payment.totalPayment} € </Table.Cell>
                        <Table.Cell>
                            <Icon name={getIconPaymentType(payment.paymentType)}/>
                        </Table.Cell>
                        <Table.Cell>{ moment(payment.created_at).format("DD/MM/YYYY - HH:MM")}</Table.Cell>
                        <Table.Cell textAlign='right'>
                            <Button icon onClick={() => showDetails(payment)}>
                                <Icon name='eye'/>
                            </Button>
                        </Table.Cell>
                    </Table.Row>
                ))}
            </Table.Body>
        </Table>
        <ModalBasic
            show={showModal}
            onClose={openCloseModal}
            title={titleModal}
            children={contentModal}
        />
        </>
    )
}
