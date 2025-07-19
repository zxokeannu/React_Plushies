import Card from '../componets/Card';

function Favorites({ items, SearchValue, setSearchValue, onChangeSearchInput, onAddToCart, onAddToFavorite }) {
  return (
    <div className="container p-5">
      <div className="d-flex align-content-center justify-content-between mb-5 ">
        <h1>{SearchValue ? `Поиск по запросу: "${SearchValue}"` : 'Закладочки'}</h1>
        <div className="align-content-center search-block flex-shrink-0 ">
          <img className="pe-2 ps-2 me-2" src="/img/search.png" alt="Search" />
          <input onChange={onChangeSearchInput} value={SearchValue} placeholder="Найди её.." />
          {SearchValue && <img onClick={() => setSearchValue('')} className="remove-btn ms-2" src="/img/btn-rem.svg" alt="remove" />}
        </div>
      </div>

      <div className="row g-4">
        {
          items.length > 0 ? (
            items.filter((item) => item.title.toLowerCase().includes(SearchValue.toLowerCase())).map((item) =>
            (
              <div className="col-3" key={item.id}>
                <Card
                  id={item.id}
                  title={item.title}
                  count={item.count}
                  imageURL={item.imageURL}
                  OnClickAdd={(item) => onAddToCart(item)}
                  isFavorite={true}
                  onFavorite={() => onAddToFavorite(item)}
                  onPlus={() => onAddToCart(item)}
                />
              </div>
            ))
          ) : (

            <h2> В избранном пусто </h2>
          )
        }
      </div>
    </div>
  );
}

export default Favorites;