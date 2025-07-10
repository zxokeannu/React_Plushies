function CartDrawer(props) {
    return (
        <div className="overlay">
            <div className="Drawer ">
                <h2 className="pb-3 d-flex justify-content-between"> Просмотр <img onClick={props.onClose} className="remove-btn" src="/img/btn-rem.svg" alt="remove" /> </h2>
                <div className="main-item pe-3">
                    <div className="cart-item d-flex align-center mb-3">
                        <div className="cart-item-img">
                            <img src="/img/l3.jpg" alt="sneak" />
                        </div>
                        <div>
                            <p className="mb-2">
                                Приятное вопспоминание о тебе
                            </p>
                            <b> и еще 130...</b>
                        </div>
                        <img className="remove-btn" src="/img/btn-rem.svg" alt="remove" />
                    </div>

                    <div className="cart-item d-flex align-center mb-3">
                        <div className="cart-item-img">
                            <img src="/img/l6.jpg" alt="sneak" />
                        </div>
                        <div>
                            <p className="mb-2">
                                Помнишь, мы висели вместе?
                            </p>
                            <b> и еще 200...</b>
                        </div>
                        <img className="remove-btn" src="/img/btn-rem.svg" alt="remove" />
                    </div>

                    <div className="cart-item d-flex align-center mb-3">
                        <div className="cart-item-img">
                            <img src="/img/l4.jpg" alt="sneak" />
                        </div>
                        <div>
                            <p className="mb-2">
                                Памятный день в тот день
                            </p>
                            <b> и еще 730...</b>
                        </div>
                        <img className="remove-btn" src="/img/btn-rem.svg" alt="remove" />
                    </div>
                </div>



                <div className="CardTotalBlock">
                    <ul>
                        <li>
                            <span>Итого:</span>
                            <div></div>
                            <b> 1202 восп.</b>
                        </li>
                        <li>
                            <span>Сколько?</span>
                            <div></div>
                            <b> Любовь</b>
                        </li>
                    </ul>
                    <button className="GreenButton"> Оформить заказ <img className="ps-2" src="/img/arrow.svg" /> </button>
                </div>
            </div>
        </div>);
}

export default CartDrawer;