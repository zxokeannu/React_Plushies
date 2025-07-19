import { AppContext } from "../context";
import React from "react";

export const useCart = () => {
    const { CardItems, setCardItems } = React.useContext(AppContext)

    const totalPrice = CardItems.reduce((sum, obj) => obj.count + sum, 0)
    const tax = totalPrice * 0.05;
    const roundedTax = Math.round(tax)

    return { CardItems, setCardItems, totalPrice, roundedTax };
}

