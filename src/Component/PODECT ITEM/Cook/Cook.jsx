import PropTypes from 'prop-types';
import React from 'react';

const Cook = ({cook}) => {
    const{recipe_name,preparation_time,calories}=cook
    return (
        <div>
            
                
            
            <ul className='flex ml-5 mb-4'>
                <li className='ml-5'>{recipe_name}</li>
                <li className='ml-5'>{preparation_time}</li>
                <li className='ml-5'>{calories}</li>
                
            </ul>
        </div>
    );
};
Cook.propTypes={
    cook:PropTypes.object
}
export default Cook;