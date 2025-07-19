import styles from '../componets/Card/Button.module.scss'
import { Link } from 'react-router-dom';
import React, { useState } from 'react';


function Fun() {
  const buttonTexts = [
    'Что же такое любовь?',
    'вспомнить - не так просто',
    'уходи, все равно здесь делать нечего',
    'бессмысленно',
    'и тебе это нравиться?',
    'это - реквием'
  ];



  const [position, setPosition] = useState({ top: '50%', left: '50%' });

  const [buttonText, setButtonText] = useState(
    buttonTexts[Math.floor(Math.random() * buttonTexts.length)]
  );


  const handleButtonClick = () => {
    const newTop = Math.floor(Math.random() * 85);
    const newLeft = Math.floor(Math.random() * 85);

    setPosition({
      top: `${newTop}%`,
      left: `${newLeft}%`,
    });

    const randomIndex = Math.floor(Math.random() * buttonTexts.length);
    setButtonText(buttonTexts[randomIndex]);

  };

  return (
    <div className="container p-5">

      <div className="d-flex align-items-center justify-content-between mb-5">
        <h1>Ты нашел это место?</h1>
      </div>

      <div className={styles['random-button-container']}>

        <button
          className={styles['random-button']}

          style={{
            top: position.top,
            left: position.left,
          }}
          onClick={handleButtonClick} onMouseEnter={handleButtonClick}
        >
          {buttonText}
        </button>

        <Link to="/video"
          className={styles['corner-button']}
          target="_blank" rel="noopener noreferrer"
        >
          нужна помощь?
        </Link>
      </div>

    </div>
  );
}

export default Fun;