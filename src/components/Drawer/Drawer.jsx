import React from 'react';
import style from './Drawer.module.scss';
const Drawer = ({onCloseCart, onRemove, items = []}) => {
    return (
        <div  className="overlay">
            <div className="drawer d-flex flex-column">
                <h2  className='mb-30 d-flex justify-between'>Корзина <img onClick={onCloseCart} className='removeBtn cu-p' src="/img/btn-remove.svg" alt="Close"/></h2>
                {
                    items.length > 0 ?
                        (
                            <div className=" d-flex flex-column">
                                <div className="items">
                                    {items.map((obj) => (
                                        <div className="cartItem d-flex align-center mb-20">
                                            <div style={{backgroundImage: `url(${obj.imageurl})`}} className="cartItemImg"></div>
                                            <div className='mr-20 flex'>
                                                <p className='mb-5'>{obj.name}</p>
                                                <b>{obj.price} руб.</b>
                                            </div>
                                            <div>

                                                <img className='removeBtn' onClick={() => onRemove(obj.id)} src="/img/btn-remove.svg" alt="Remove"/>
                                            </div>
                                        </div>
                                    )) }
                                </div>
                                <div className="cartTotalBlock">
                                    <ul>
                                        <li>
                                            <span>Итого:</span>
                                            <div></div>
                                            <b>21 498 руб.</b>
                                        </li>
                                        <li>
                                            <span>Налог 5%:</span>
                                            <div></div>
                                            <b>1074 руб.</b>
                                        </li>
                                    </ul>
                                    <button className='greenBtn'>Оформить заказ <img src="/img/arrow.svg" alt="Arrow"/></button>
                                </div>
                            </div>
                         )
                    :
                       ( <div className="cartEmpty d-flex flex-column align-center justify-center flex ">
                        <img src="/img/emptybox.png" alt="empty" width={120} height={120} className="mb-20"/>
                        <h2>Корзина пустая</h2>
                        <p className="opacity-6">Добавьте хотя бы одну пару кроссовок, чтобы сделать заказ.</p>
                        <button onClick={onCloseCart} className="greenBtn">
                            <img src="/img/backarrow.svg" alt="backarrow"/>
                            Вернуться назад
                        </button>
                         </div>)
                }



            </div>
        </div>
    );
};

export default Drawer;