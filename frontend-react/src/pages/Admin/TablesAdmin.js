import React, { useState, useEffect } from 'react';
import { Loader } from 'semantic-ui-react';
import { HeaderPage, TableTablesAdmin, AddEditTableForm } from "../../components/Admin";
import { ModalBasic } from "../../components/Common";
import { useTable } from "../../hooks";

export function TablesAdmin() {
    const {loading, tables, getTables, deleteTable } = useTable();
    const [titleModal, setTitleModal] = useState(null);
    const [ showModal, setShowModal ] = useState(null);
    const [contentModal, setContentModal] = useState(null);
    const [refetch, setRefetch] = useState(false);

    useEffect(() => { getTables(); }, [refetch]);

    const openCloseModal = () => setShowModal((prev) => !prev);
    const onRefecth = () => setRefetch((prev) => !prev)

    const addTable = () => {
        setTitleModal("Crear mesa");
        setContentModal(<AddEditTableForm onClose={openCloseModal} onRefecth={onRefecth} />);
        openCloseModal();
    }

    const updateTable = (data) => {
        setTitleModal("Actualizar mesa");
        setContentModal(<AddEditTableForm onClose={openCloseModal} onRefecth={onRefecth} table={data}/>);
        openCloseModal();
    }

    const onDeleteTable = async (data) => {
        const result = window.confirm(`¿Desea eliminar la mesa ${data.number}?`);

        if (result) {
            try {
                await deleteTable(data.id);
                onRefecth();
            } catch (error) {
                console.error(error);
            }
        }
    }
    


    return (
      <>
        <HeaderPage title="Mesas" btnTitle="Crear nueva mesa" btnClick={addTable}/>
        { loading ? (
            <Loader active inline='centered'>
                Cargando...
            </Loader>
        ) : (
            <TableTablesAdmin tables={tables} updateTable={updateTable} onDeleteTable={onDeleteTable}/>
        )}


        <ModalBasic 
            show={showModal}
            onClose={openCloseModal}
            title={titleModal}
            children={contentModal}
        />
      </>
    )
}
