import Button from "../Elements/Button";
import { Link } from "react-router-dom";   
import { useDispatch } from "react-redux"; 
import { addToCart } from "../../redux/actions/cartSlice";

const CardProduct = (props) => {
    const { children } = props;
    return (
        <div className="w-full max-w-sm bg-gray-800 border border-gray-700 rounded-lg shadow mx-3 flex flex-col justify-between my-2">
            {children}
        </div>
    );
};

const Header = (props) => {
    const { image, id } = props;
    return (
        <Link to={`/product/${id}`}>
            <img src={ image } alt="product" className="p-8 rounded-t-lg h-60 w-full object-cover" />
        </Link>
    );
};

const Body = (props) => {
    const { title, children } = props;
    return (
        <div className="px-5 pb-5">
            <a href="#">
                <h5 className="text-xl font-semibold tracking-tight text-white">
                    { title.substring(0, 20) }...
                </h5>
                <p className="text-s text-white">
                    {children.substring(0, 80)}...
                </p>
            </a>
        </div>
    );
};

const Footer = (props) => {
    const { price, id } = props;
    const dispatch = useDispatch();
    return (
        <div className="flex items-center justify-between px-5 pb-5">
            <span className="text-xl font-bold text-white"> { price.toLocaleString('id-ID', {style: 'currency', currency : 'USD'}) }</span>
            <Button variant="bg-blue-600" onClick={() => dispatch(addToCart({id, qty: 1}))}>
                Add To Cart
            </Button>
        </div>
    );
};

CardProduct.Header = Header;
CardProduct.Body = Body;
CardProduct.Footer = Footer;

export default CardProduct;