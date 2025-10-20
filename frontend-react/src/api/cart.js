import { PRODUCT_CART } from "../utils/constants";

export function getProductsCart() {
    const response = localStorage.getItem(PRODUCT_CART);
    return JSON.parse(response || "[]" );
}

export function addProductCart(idProduct) {
    const products = getProductsCart();
    products.push(idProduct);
    localStorage.setItem(PRODUCT_CART, JSON.stringify(products));
}

export function removeProductCartApi(idProduct) {
    const idProducts = getProductsCart();
    idProducts.splice(idProduct, 1); 
    localStorage.setItem(PRODUCT_CART, JSON.stringify(idProducts));
}

export function cleanProductCartApi(){
    localStorage.removeItem(PRODUCT_CART);
}
