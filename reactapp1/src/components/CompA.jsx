import React from 'react'
import CompB from './compB';

const CompA = (props) => {
    return (
        <div>
            <CompB data={props.data} />
        </div>
    );
};

export default CompA;