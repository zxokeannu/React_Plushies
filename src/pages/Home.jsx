import Card from '../componets/Card';
import {AppContext} from '../context';
import React from 'react';


function Home({ items = [], SearchValue, setSearchValue, onChangeSearchInput, onAddToCart, favorites, onAddToFavorite, CardItems }) {

    const {isItemAdded} = React.useContext(AppContext)

    const renderItems = () => {
    return (
        items.filter((obj) => obj.title.toLowerCase().includes(SearchValue.toLowerCase())).map((obj) =>
        (<div className="col-lg-3 col-md-6" key={obj.id}>
            <Card
                id={obj.id}
                title={obj.title}
                count={obj.count}
                imageURL={obj.imageURL}
                added={isItemAdded(obj.id)}
                OnClickAdd={(item) => onAddToCart(item)}
                onFavorite={() => onAddToFavorite(obj)}
                isFavorite={favorites.some((favItem) => favItem.id === obj.id)}
            />
        </div>
        ))

    )
}
    return (
        <div className="container p-5">
            <div className="d-flex align-content-center justify-content-between mb-5 ">
                <h1>{SearchValue ? `Поиск по запросу: "${SearchValue}"` : 'Воспоминания'}</h1>
                <div className="align-content-center search-block flex-shrink-0 ">
                    <img className="pe-2 ps-2 me-2" src="/img/search.png" alt="Search" />
                    <input onChange={onChangeSearchInput} value={SearchValue} placeholder="Найди её.." />
                    {SearchValue && <img onClick={() => setSearchValue('')} className="remove-btn ms-2" src="/img/btn-rem.svg" alt="remove" />}
                </div>
            </div>

            <div className="row g-4">
                {renderItems()}
            </div>
        </div>
    )
}

export default Home;