import React from 'react';
import { Form, Button } from 'semantic-ui-react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useTable } from "../../../../hooks";
import "./AddEditTableForm.scss";

export function AddEditTableForm(props) {
    const { onClose, onRefecth, table } = props;
    const { addTable, updateTable } = useTable();

    const formik = useFormik({
        initialValues: initialValues(table),
        validationSchema: Yup.object(validationSchema()),
        validateOnChange: false,
        onSubmit: async (formValues) => {
            if (table) updateTable(table.id, formValues);
            else await addTable(formValues);
            onRefecth();
            onClose();
        }
    })
    return (
        <Form className='add-edit-table-form' onSubmit={formik.handleSubmit}>
            <Form.Input type='number' name='number' placeholder="Ingresa el numero de la mesa" value={formik.values.number} onChange={formik.handleChange} error={formik.errors.number}/>
            <Form.Input name='description' placeholder="Descripcion de la mesa" value={formik.values.description} onChange={formik.handleChange} error={formik.errors.description}/>

            <Button type='submit' primary fluid content="Crear" />
        </Form>
    )
}


function initialValues(data) {
    return {
        number: data?.number || "",
        description: data?.description || "",
    }
}

function validationSchema() {
    return {
        number: Yup.number().required(true),
        description: Yup.string()
    }
}