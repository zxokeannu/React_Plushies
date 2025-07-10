import React from 'react';
import Card from './componets/Card';
import Header from './componets/Header'
import CartDrawer from './componets/CartDrawer'

const arr = [
  {
    title: 'Первые дни знакомства',
    count: 320,
    imageURL: "/img/l1.jpg"
  },
  {
    title: "Влюбленность еще больше",
    count: 125,
    imageURL: "/img/l2.jpg"
  },
  {
    title: "Радостные события",
    count: 4267,
    imageURL: "/img/l3.jpg"
  },
  {
    title: "Знаменательные дни",
    count: 564,
    imageURL: "/img/l4.jpg"
  },
  {
    title: "Годовщина",
    count: 120,
    imageURL: "/img/l5.jpg"
  },
  {
    title: "Будние дни",
    count: 1028,
    imageURL: "/img/l6.jpg"
  }
]

function App() {
  const [cartOpened, setCartOpened] = React.useState(false)

  return (
    <div className="Wrapper">
      {cartOpened ? < CartDrawer onClose={() => setCartOpened(false)} /> : null}
      < Header onClickCart={() => setCartOpened(true)} />
      <div className="container p-5">
        <div className="d-flex align-content-center justify-content-between mb-5">
          <h1>Воспоминания</h1>
          <div className="align-content-center search-block">
            <img className="pe-2 ps-2" src="/img/search.png" alt="Search" />
            <input placeholder="Найди её.." />
          </div>
        </div>

        <div className="row g-4">
          {arr.map((obj) =>
          (<div className="col-3" >
            <Card
              title={obj.title}
              count={obj.count}
              imageURL={obj.imageURL}
              OnClickFav={() => alert('Ты хочешь добавить это в любимые?')}
              OnClickAdd={() => alert('Ты это еще вспомнишь')}
            />
          </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
