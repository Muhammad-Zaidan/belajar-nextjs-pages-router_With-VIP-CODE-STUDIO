import React, { Fragment, use, useState } from "react"; 
import CardProduct from "../Components/Fragments/CardProduct";
import { useEffect } from "react";
import { getProducts } from "../services/product.service";
import { useLogin } from "../hooks/useLogin";
import TableCart from "../Components/Fragments/TableCart";
import Navbar from "../Components/Layouts/Navbar";
import { useContext } from "react";
import { DarkMode } from "../context/DarkMode.jsx";

const ProductsPage = () => {
    const [products, setProducts] = useState([]);
    const {isDarkMode, setIsDarkMode} = useContext(DarkMode);
    useLogin();

    useEffect(() => {
        getProducts((data) => {
            setProducts(data);
        });
    }, []);

    return (
        <Fragment>
            <Navbar />
            <div className={`flex justify-center py-5 ${isDarkMode ? "bg-gray-900" : "bg-white"}`}>
                <div className="w-3/4 flex flex-wrap">
                    {products.map((product) => (
                        <CardProduct key={product.id}>
                            <CardProduct.Header image={product.image} id={product.id} />
                            <CardProduct.Body title={product.title}>
                                {product.description}
                            </CardProduct.Body>
                            <CardProduct.Footer
                                price={product.price}
                                id={product.id}
                            />
                        </CardProduct>
                    ))}
                </div>
                <div className="w-1/4 px-4">
                    <div className="text-xl font-bold text-blue-600 mb-2">Cart</div>
                        <TableCart products={products}></TableCart>
                    </div>

            </div>
        </Fragment>
    );
};

export default ProductsPage;