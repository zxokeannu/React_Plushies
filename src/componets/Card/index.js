import React from 'react';
import styles from './Card.module.scss'
import ContentLoader from 'react-content-loader';

function Card({ id, title, imageURL, count, onFavorite, isFavorite = false, OnClickAdd, added = false, loading = false }) {
    const [isAdded, SetIsAdded] = React.useState(added);

    const onClickPlus = () => {
        OnClickAdd({id, title, imageURL, count });
        SetIsAdded(!isAdded);
    };

    const onClickFavorite = () => {
        onFavorite();
    }

    return (
        <div className="d-flex h-100 justify-content-center">
            <div className={`${styles['card-buy']} d-flex flex-column`}>
                {
                    loading ? <ContentLoader
                        speed={2}
                        width={155}
                        height={265}
                        viewBox='0 0 155 265'
                        backgroundColor='#f3f3f3'
                        foregroundColor='#ecebeb'>
                        <rect x="1" y="0" rx="10" ry="10" width="155" height="155" />
                        <rect x="0" y="167" rx="5" ry="5" width="155" height="15" />
                        <rect x="0" y="187" rx="5" ry="5" width="100" height="15" />
                        <rect x="1" y="234" rx="5" ry="5" width="80" height="25" />
                        <rect x="124" y="230" rx="10" ry="10" width="32" height="32" />
                    </ContentLoader> 
                    : 
                    <>
                        <div className="fav" onClick={onClickFavorite}>
                            <img className="p-2" src={isFavorite ? '/img/like.svg' : '/img/unlike.svg'} alt="unlike" />
                        </div>
                        <img className="img-fluid" src={imageURL} alt="Sneakers" />
                        <h5 className="pt-2" > {title} </h5>
                        <div className="d-flex justify-content-between align-items-center mt-auto">
                            <div>
                                <p> Цена: </p>
                                <b> {count} руб</b>
                            </div>
                            <img
                                className={styles.plus}
                                onClick={onClickPlus}
                                src={isAdded ? "/img/btnPlusAdd.svg" : "/img/btnPlus.svg"}
                                alt="Plus" />
                        </div>
                    </>
                }
            </div>
        </div>
    );
}

export default Card;