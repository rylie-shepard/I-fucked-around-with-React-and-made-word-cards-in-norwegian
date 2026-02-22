import React from "react";
import './CardsContainer.css';
import WordCard from '../WordCard/WordCard';

export default function CardsContainer({words}) {

    const cardList = words.map(word => <WordCard en={word.en} no={word.no} key={`${word.en}-${word.no}`} />);

    
    return (
        <section  className="card-container">
            {cardList}
        </section>
    )
}