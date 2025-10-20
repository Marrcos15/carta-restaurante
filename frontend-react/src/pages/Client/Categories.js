import React, {useEffect} from 'react';
import { Loader } from 'semantic-ui-react';
import { ListCategories } from '../../components/Client';
import { useCategory } from '../../hooks';


export function Categories() {
    const { loading, categories, getCategories } = useCategory();
    useEffect(()=> {getCategories()}, []);

    return (
        <div>
            <h3>Categorias</h3>
            { loading ? (
                <Loader inline='centered' active>
                    Cargando ...
                </Loader>
            ) : (
                <ListCategories categories={categories} />
            )}
        </div>
    )
}
