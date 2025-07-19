import React from 'react'
import { AppContext } from '../context';

const Information = ({title, description, buttonText}) => {
    const {setCartOpened} = React.useContext(AppContext);

    return (
    <div class="d-flex align-items-center justify-content-center flex-column flex-grow-1 text-center">
        <h2 className="pb-4 justify-content-center"> {title} </h2>
        <p className="opacity-50"> {description} </p>
        <button onClick={() => setCartOpened(false)} className="GreenButton">
            <img className="" src="/img/arrow.svg" alt="Ok" /> {buttonText}
        </button>
    </div>
    )
}

export default Information;