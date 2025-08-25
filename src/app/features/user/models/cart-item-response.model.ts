export interface CartItemResponse {
    cartItemID : number | null;
    productID : number;
    productName : string;
    cartQuantity : number;
    productStock : number;
    totalAmount : number;
}

