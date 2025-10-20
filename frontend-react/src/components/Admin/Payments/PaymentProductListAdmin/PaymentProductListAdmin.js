import React, { useState, useEffect } from 'react';
import { Card, Header, Table, Icon, Label, Image } from 'semantic-ui-react';
import { map } from 'lodash';
import { useOrder } from '../../../../hooks';
import "./PaymentProductListAdmin.scss";

export function PaymentProductListAdmin(props) {
    const { payment } = props;
    const { id, table_data, totalPayment, paymentType, statusPayment, created_at } = payment;
    const { getOrdersByPayment } = useOrder();

    const [orders, setOrders] = useState(undefined);

    useEffect(() => {
        (async () => {
            const response = await getOrdersByPayment(id);
            setOrders(response);
        })()
    },[]);

  return (
    <Card fluid className="payment-product-list-admin">
      <Card.Content>
        <Header as="h3">
          <Icon name="credit card" color="blue" />
          <Header.Content>
            Pago #{id}
            <Header.Subheader>
              Mesa {table_data?.number}
            </Header.Subheader>
          </Header.Content>
        </Header>
      </Card.Content>

      <Card.Content>
        <Table celled compact="very" striped>
          <Table.Header>
            <Table.Row>
              <Table.HeaderCell width={8}>Producto</Table.HeaderCell>
              <Table.HeaderCell width={4} textAlign="center">Imagen</Table.HeaderCell>
              <Table.HeaderCell width={4} textAlign="right">Precio (€)</Table.HeaderCell>
            </Table.Row>
          </Table.Header>

          <Table.Body>
            {map(orders, (order, index) => (
              <Table.Row key={index}>
                <Table.Cell>{order.product_data?.title}</Table.Cell>
                <Table.Cell textAlign="center">
                  {order.product_data?.image ? (
                    <Image
                      src={order.product_data.image}
                      alt={order.product_data.title}
                      size="tiny"
                      rounded
                      centered
                      bordered
                      className="product-image"
                    />
                  ) : (
                    <Icon name="image outline" color="grey" size="large" />
                  )}
                </Table.Cell>
                <Table.Cell textAlign="right">
                  {parseFloat(order.product_data?.price || 0).toFixed(2)}
                </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>

          <Table.Footer>
            <Table.Row>
              <Table.HeaderCell colSpan="2" textAlign="right">
                <strong>Total:</strong>
              </Table.HeaderCell>
              <Table.HeaderCell textAlign="right">
                <strong>{parseFloat(totalPayment).toFixed(2)} €</strong>
              </Table.HeaderCell>
            </Table.Row>
          </Table.Footer>
        </Table>
      </Card.Content>

      <Card.Content extra>
        <Label color={statusPayment === "PAID" ? "green" : "orange"}>
          {statusPayment}
        </Label>
        <Label color="blue">{paymentType}</Label>
        <span style={{ float: "right", opacity: 0.8 }}>
          <Icon name="calendar alternate outline" />{" "}
          {new Date(created_at).toLocaleString()}
        </span>
      </Card.Content>
    </Card>
  );
}
