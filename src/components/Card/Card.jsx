import React, { useState} from 'react';
import styleCard from './Card.module.scss';


const Card = ({title, price, imageUrl, onFavorite, onPlus}) => {
    const [isAdded, setIsAdded] = useState(false);
    const [isFavorite, setIsFavorite] = useState(false);
    const onFavoriteClick = () => {
        setIsFavorite(!isFavorite);
    }
    const onClickPlus = () => {
        onPlus(title, price, imageUrl);
        setIsAdded(!isAdded)
    }

    return (
        <div className={styleCard.card}>
            <div className={styleCard.favorite} onClick={onFavoriteClick}>
                <img src={isFavorite ? "/img/heart-liked.svg" : "/img/heart-unliked.svg"} alt="Unliked"/>
            </div>
            <img width={133} height={112} src={imageUrl} alt="Sneakers"/>
            <h5>{title}</h5>
            <div className='d-flex justify-between align-center'>
                <div className='d-flex flex-column'>
                    <span>Цена:</span>
                    <b>{price} руб.</b>
                </div>
                <img className={styleCard.plus} onClick={onClickPlus} src={isAdded ? "/img/btn-checked.svg" : "/img/btn-plus.svg"} alt="plus"/>
            </div>
        </div>
    );
};

export default Card;