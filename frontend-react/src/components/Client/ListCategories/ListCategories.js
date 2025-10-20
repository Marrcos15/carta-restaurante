import React from 'react';
import { useNavigate, useLocation } from "react-router-dom";
import { Image } from 'semantic-ui-react';
import { map } from 'lodash';
import './ListCategories.scss';

export  function ListCategories(props) {
    const { categories } = props;

    const navigation = useNavigate();
    const location = useLocation();


    const goToCategory = (id) => {
        navigation(`${location.pathname}/${id}`);
    };
    
    return (
        <div className='list-categories-client'>
            { map(categories, (category) => (
                <div key={category.id} className='list-categories-client__category' onClick={() => goToCategory(category.id)}>
                    <Image src={category.image} size='small'/>
                    <span> { category.title} </span>
                </div>
            ))}
        </div>
    )
}
