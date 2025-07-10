import React from 'react';
import styles from './Card.module.scss'

function Card(props) {
    const [isAdded, SetIsAdded] = React.useState(false);

    const onClickPlus = () => {
        SetIsAdded(!isAdded);
    };

    return (
        <div className="d-flex h-100 justify-content-center">
            <div className={`${styles['card-buy']} d-flex flex-column`}>
                <div className="fav" onClick={props.OnClickFav}>
                    <img className="p-2" src="/img/unlike.svg" alt="unlike" />
                </div>
                <img className="img-fluid" src={props.imageURL} alt="Sneakers" />
                <h5 className="pt-2" > {props.title} </h5>
                <div className="d-flex justify-content-between align-items-center mt-auto">
                    <div>
                        <p> Историй: </p>
                        <b> {props.count}</b>
                    </div>
                    <img
                        className={styles.plus}
                        onClick={onClickPlus}
                        src={isAdded ? "/img/btnPlusAdd.svg" : "/img/btnPlus.svg"}
                        alt="Plus" />
                </div>
            </div>
        </div>
    );
}

export default Card;