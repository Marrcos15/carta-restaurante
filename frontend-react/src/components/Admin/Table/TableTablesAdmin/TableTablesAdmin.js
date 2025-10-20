import React from 'react';
import { Table, Button, Icon, Tab } from 'semantic-ui-react';
import { map } from 'lodash';
import "./TableTablesAdmin.scss";

export function TableTablesAdmin(props) {
    const { tables, updateTable, onDeleteTable } = props;

    return (
        <Table className='table-tables-admin'>
            <Table.Header>
                <Table.Row>
                    <Table.HeaderCell>Número</Table.HeaderCell>
                    <Table.HeaderCell>Descripcion</Table.HeaderCell>
                    <Table.HeaderCell></Table.HeaderCell>
                </Table.Row>
            </Table.Header>
            <Table.Body>
                {map(tables, (table, index) => (
                    <Table.Row key={index}>
                        <Table.Cell> Mesa {table.number} </Table.Cell>
                        <Table.Cell> {table.description} </Table.Cell>
                        <Actions table={table} updateTable={updateTable} onDeleteTable={onDeleteTable}/>
                    </Table.Row>
                ))}
            </Table.Body>
        </Table>
    )
}


function Actions(props) {
    const { table, updateTable, onDeleteTable } = props;
    return (
        <Table.Cell textAlign='right'>
            <Button icon onClick={() => updateTable(table)}>
                <Icon name='pencil'/>
            </Button>
            <Button icon negative onClick={() => onDeleteTable(table)}>
                <Icon name='close'/>
            </Button>
        </Table.Cell>
    )
}