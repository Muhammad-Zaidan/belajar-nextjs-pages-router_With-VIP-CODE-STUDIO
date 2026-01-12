import { useState, useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import { useContext } from "react";
import { DarkMode } from "../../context/DarkMode.jsx";
import { useTotalPrice, useTotalPriceDispatch } from "../../context/TotalPriceContext.jsx";


const TableCart = (props) => {
    const {products} = props;
    const cart = useSelector((state) => state.cart.data);
    const {isDarkMode, setIsDarkMode} = useContext(DarkMode);
    const dispatch = useTotalPriceDispatch();
    const { total } = useTotalPrice();
    useEffect(() => {
            if (cart.length > 0) {
                const total = cart.reduce((acc, item) => {
                const product = products.find(p => p.id === item.id);
                return acc + (product ? product.price * item.qty : 0);
            }, 0);
            dispatch({ type: "UPDATE", payload: { total } });
            localStorage.setItem("cart", JSON.stringify(cart));
            }
        }, [cart, products]);

    const totalPriceRef = useRef(null);
    useEffect(() => {
        if (cart.length > 0) {
        totalPriceRef.current.style.display = "table-row";
        } else {
        totalPriceRef.current.style.display = "none";
        }
    }, [cart]);

    return (
        <table className={`w-full text-sm text-left border-collapse ${isDarkMode ? "bg-gray-800 text-white" : "bg-white text-gray-700"}`}>
                        <thead>
                        <tr className="text-white bg-blue-600">
                            <th className="p-2">Product</th>
                            <th className="p-2">Price</th>
                            <th className="p-2">Qty</th>
                            <th className="p-2">Total</th>
                        </tr>
                        </thead>
                        <tbody>
                        {cart.map((item) => {
                            const product = products.find((p) => p.id === item.id);
                            return (
                            <tr key={item.id} className="border-b border-gray-600 text-gray-700">
                                <td className="p-2">{product ? product.title : "Unknown"}</td>
                                <td className="p-2">
                                {product ? product.price.toLocaleString('id-ID', { style: 'currency', currency: 'USD' }) : "N/A"}
                                </td>
                                <td className="p-2">{item.qty}</td>
                                <td className="p-2">
                                {product ? (product.price * item.qty).toLocaleString('id-ID', { style: 'currency', currency: 'USD' }) : "N/A"}
                                </td>
                            </tr>
                            );
                        })}
                            <tr ref={totalPriceRef}>
                                <td colSpan={3}>
                                    <b>Price</b>
                                </td>
                                <td>
                                    <b>
                                        {" "}
                                        {total.toLocaleString('id-ID', {
                                            style: 'currency',
                                            currency: 'USD'
                                        })}
                                    </b>
                                </td>
                            </tr>
                        </tbody>
                    </table>
    );
};

export default TableCart;