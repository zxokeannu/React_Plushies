import Information from "./Information";
import React from "react";
import { useCart } from "../hooks/useCart";

function CartDrawer({ onClose, onRemove, items = [] }) {
    const { setCardItems, totalPrice, roundedTax } = useCart();
    const [isOrderComplete, setIsOrderComplete] = React.useState(false)


    const onClickOrder = async () => {
        try {
            const removalPromises = items.map((obj) => onRemove(obj.id));
            await Promise.all(removalPromises);

            setIsOrderComplete(true);
            setCardItems([]);

        } catch (error) {
            alert('?23+?w[e] :(');
            console.error('Ошибка при оформлении заказа:', error);
        }
    }

    return (
        <div className="overlay" >
            <div className="Drawer ">
                <h2 className="pb-3 d-flex justify-content-between"> Просмотр <img onClick={onClose} className="remove-btn" src="/img/btn-rem.svg" alt="remove" /> </h2>

                {items.length > 0 ? (<>
                    <div className="main-item">
                        {items.map((obj) => (
                            <div className="cart-item d-flex align-center mb-3">
                                <div className="cart-item-img" style={{ backgroundImage: `url(${obj.imageURL})` }}>
                                </div>
                                <div className="d-flex flex-grow-1 align-items-center">
                                    <div className="me-3">
                                        <p className="mb-2">
                                            {obj.title}
                                        </p>
                                        <b> {obj.count} руб.</b>
                                    </div>
                                    <img onClick={() => onRemove(obj.id)} className="remove-btn ms-auto" src="/img/btn-rem.svg" alt="remove" />
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="CardTotalBlock">
                        <ul>
                            <li>
                                <span>Итого:</span>
                                <div></div>
                                <b> {totalPrice} руб.</b>
                            </li>
                            <li>
                                <span>Скидка</span>
                                <div></div>
                                <b> {roundedTax} Руб. </b>
                            </li>
                        </ul>
                        <button onClick={onClickOrder} className="GreenButton"> Оформить заказ
                            <img className="ps-2" src="/img/arrow.svg" alt="Ok" />
                        </button>
                    </div>
                </>
                ) : (
                    <Information
                        title={isOrderComplete ? "Спасибо за покупку!" : "Тут правда ничего нет?"}
                        description={isOrderComplete ? "Пускай плюши будут греть вас" : "Вы ничего не взяли..."}
                        buttonText={isOrderComplete ? "На главную" : "На главную"} />
                )}
            </div>
        </div>);
}

export default CartDrawer;