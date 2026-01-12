import Button from "../Elements/Button";
import { useLogin } from "../../hooks/useLogin";
import { useSelector } from "react-redux";
import { useState, useEffect } from "react";
import { useContext } from "react";
import { DarkMode } from "../../context/DarkMode.jsx";
import { useTotalPrice } from "../../context/TotalPriceContext.jsx";

const Navbar = () => {
    const username = useLogin();
    const [totalCart, setTotalCart] = useState(0);
    const {isDarkMode, setIsDarkMode} = useContext(DarkMode);
    const cart = useSelector((state) => state.cart.data);
    const { total } = useTotalPrice();

    useEffect(() => {
        const total = cart.reduce((acc, item) => {
            return acc + item.qty;
        }, 0);
        setTotalCart(total);
    }, [cart]);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("password");
        window.location.href = "/login";
    };
    return (
        <div className="flex justify-end h-20 bg-blue-600 text-white items-center px-10">
            { username }
            <Button
            variant="bg-black px-5 mx-3 text-white rounded"
            onClick={() => setIsDarkMode(!isDarkMode)}
          >
            {isDarkMode ? "LIGHT" : "DARK"}
          </Button>
            <Button variant="bg-black" onClick={handleLogout}>Logout</Button>
            <div className="flex items-center bg-gray-800 rounded-md ml-5 p-2">
                item : {totalCart} || Price : ${total}
            </div>
        </div>
    );
};

export default Navbar;