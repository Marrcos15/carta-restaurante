import React, {useEffect} from 'react';
import { Loader } from 'semantic-ui-react';
import { HeaderPage,TablePaymentsAdmin } from "../../components/Admin";
import { usePayment } from '../../hooks';

export function PaymentsHistoryAdmin() {
    const { loading, payments, getPaymets } = usePayment();

    useEffect(() => { getPaymets()},[]);

    return (
        <>
            <HeaderPage title="Historial de pagos" />

            { loading ? (
                <Loader active inline='centered'>
                    Cargando...
                </Loader>
            ):(
                <TablePaymentsAdmin payments={payments} />
            )}
        </>
    )
}
