import React from 'react';
import {Link} from "react-router-dom";

const Header = (props) => {
    return (
        <header className='d-flex justify-between align-center p-40'>
            <div className='d-flex align-center'>
                <Link to="/">
                    <img width={40} height={40} src='/img/sneaker.png'/>
                    <div>
                        <h3 className='text-uppercase'> React Sneakers</h3>
                        <p>Магазин кроссовок</p>
                    </div>
                </Link>
            </div>
            <div>
                <ul className='d-flex'>
                    <li onClick={props.onClickCart} className='mr-30 cu-p'>
                        <img width={18} height={18} src='/img/cart.svg'/>
                        <span> 12000 руб.</span>
                    </li>
                    <Link to="/favorite">
                        <li onClick={props.onClickFavorite} className="mr-30 cu-p">
                            <img src="/img/favorite-btn.svg" alt="favorite"/>
                        </li>
                    </Link>
                    <li >
                        <img width={18} height={18} src='/img/user.svg'/>
                    </li>
                </ul>
            </div>
        </header>
    );
};

export default Header;