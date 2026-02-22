import React from 'react';
import './WordCard.css';

export default function WordCard(props) {
    const [face, setFace] = React.useState('front');

    const cardContent = face ? <div className='card-front'>English: {props.en}</div> : <div className='card-back'>Norwegian: {props.no}</div>;

    const handleClick = () => {
        // e.preventDefult(); // Used in case of form fiields, but is not needed here; `const handelClick = (e) => {}` to use.
        setFace(!face);
    }

    return (
        <div className='word-card' onClick={handleClick}>
            {cardContent}
        </div>
    )
}

