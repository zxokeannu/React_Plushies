function Header(props) {
    return (
        <header className="d-flex justify-content-between align-items-center p-5">
            <div className="d-flex align-items-center">
                <img className="pe-2 pb-2" width={80} height={80} src="/img/eye.png" />
                <div className="">
                    <h3 className="text-uppercase">Love is</h3>
                    <p>Воспоминания о счастье</p>
                </div>
            </div>

            <ul className="d-flex">
                <li onClick={props.onClickCart} className="mr-30 cu-p">
                    <img width={40} height={40} src="/img/heart.png" />
                    <span className="ps-2"> 723 восп. </span>
                </li>
                <li>
                    <img width={40} height={40} src="/img/acc.svg" />
                </li>
            </ul>
        </header>);
}

export default Header;