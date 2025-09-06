import { Link } from 'react-router-dom';
import React from 'react';
import { AppContext } from '../context';

function Header(props) {
    const {CardItems} = React.useContext(AppContext)
    const totalPrice = CardItems.reduce((sum,obj) => obj.count + sum, 0)

    
    return (
        <header className="d-flex justify-content-between align-items-center p-5 headerRight">
            <div className="d-flex align-items-center">
                <Link to="/Fun"> 
                <img className="pe-2 pb-2" width={100} height={100} src="/img/logo_cat.png" alt="icon" />
                </Link>
                <div className="">
                    <Link to="/"> 
                    <h3 className="text-uppercase">To Yours!</h3>
                    <p>Плюшевые плюши</p>
                    </Link>
                </div>
            </div>
            

            <ul className="d-flex headerRight">
                <Link to="/favorites">
                    <li className="mr-30 cu-p">
                        <img width={40} height={40} src="/img/heart.png" alt="fav" />
                        <span className="ps-2"> Избранное </span>
                    </li>
                </Link>
                <li onClick={props.onClickCart} className="mr-30 cu-p">
                    <img width={40} height={40} src="/img/cart.svg" alt="cart" />
                    <span className="ps-2"> {totalPrice} руб. </span>
                </li>
                <li>
                    <img width={40} height={40} src="/img/acc.svg" alt="prof" />
                </li>
            </ul>
        </header>);
}

export default Header;