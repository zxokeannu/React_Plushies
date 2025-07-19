import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Header from './componets/Header'
import CartDrawer from './componets/CartDrawer'
import axios from 'axios';
import Home from './pages/Home'
import Favorites from './pages/Favorites';
import Fun from './pages/Fun';
import { AppContext } from './context';
import {WebVideo} from './componets/WebVideo'


function App() {
  const [items, setItems] = React.useState([])
  const [CardItems, setCardItems] = React.useState([])
  const [SearchValue, setSearchValue] = React.useState('')
  const [cartOpened, setCartOpened] = React.useState(false)
  const [fav, setFav] = React.useState([]);


  React.useEffect(() => {
    async function fetchData() {
      const cartResponse = await axios.get('https://686f927c91e85fac42a19d13.mockapi.io/cart');
      const itemsResponse = await axios.get('https://686f927c91e85fac42a19d13.mockapi.io/items');

      setItems(itemsResponse.data)
      setCardItems(cartResponse.data)
    }

    fetchData();
  }, []);


  const onAddToCart = async (item) => {
    try {
      if (CardItems.find((cartItem) => Number(cartItem.id) === Number(item.id))) {
        alert('ты уже добавил это, удаляем из корзины');
        onRemoveItem(Number(item.id))
      }
      else {
        const { data } = await axios.post('https://686f927c91e85fac42a19d13.mockapi.io/cart', item)
        setCardItems((prev) => [...prev, data]);
      }
    }
    catch (error) {
      alert('что-то пошло не так...')
    }
  }

  const onAddToFavorite = (item) => {
    setFav((prev) => {
      if (prev.find((favItem) => Number(favItem.id) === Number(item.id))) {
        return prev.filter((favItem) => Number(favItem.id) !== Number(item.id));
      } else {
        return [...prev, item];
      }
    });
  };


  const onRemoveItem = (id) => {
    axios.delete(`https://686f927c91e85fac42a19d13.mockapi.io/cart/${id}`);
    setCardItems((prev) => prev.filter(item => Number(item.id) !== Number(id)));
  }

  const onChangeSearchInput = (event) => {
    setSearchValue(event.target.value);
  }

  const CloseDrawer = () => {
    setCartOpened(!cartOpened);
  }


  const isItemAdded = (id) => {
    return CardItems.some((obj) => Number(obj.id) === Number(id));
  }

  return (
    <AppContext.Provider value={{ items, CardItems, fav, isItemAdded, setCartOpened, setCardItems, CloseDrawer }}>
      <div className="Wrapper">
        {cartOpened ? < CartDrawer items={CardItems} onClose={() => setCartOpened(false)} onRemove={onRemoveItem} /> : null}
        <Header onClickCart={() => setCartOpened(true)} />
        <Routes>
          <Route path="/" element={
            <Home
              items={items}
              SearchValue={SearchValue}
              CardItems={CardItems}
              setSearchValue={setSearchValue}
              onChangeSearchInput={onChangeSearchInput}
              onAddToCart={onAddToCart}
              favorites={fav}
              onAddToFavorite={onAddToFavorite}
            />} />

          <Route path="/Favorites" element={
            <Favorites
              items={fav}
              SearchValue={SearchValue}
              setSearchValue={setSearchValue}
              onChangeSearchInput={onChangeSearchInput}
              onAddToCart={onAddToCart}
              onAddToFavorite={onAddToFavorite} />} />

          <Route path="/Fun" element={
            <Fun />}
          />

          <Route path="/video" element={
            <WebVideo />}
          />

        </Routes>
      </div>
    </AppContext.Provider>
  );
}

export default App;
