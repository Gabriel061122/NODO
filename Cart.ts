import { ProductWraper } from "./ProductWraper.ts";

export class Cart {
    private static cart: Cart= new Cart();
    private productList: ProductWraper[] = [];
    private constructor() {
    }

    public static getCart(){
        return Cart.cart;
    }

    public addProduct(product: ProductWraper){
        this.productList.push(product);
    }

    public eliminateProduct(id: number): boolean{

        for (let i = 0; i < this.productList.length; i++){
            if (this.productList[i].getProduct().getId() === id){
                this.productList.splice(id, 1);
                return true;
            }
        }

        return false;
    }

    public find(id: number): ProductWraper{
        for (let i of this.productList){
            if(i.getProduct().getId() === id){
                return i;
            }
        }

        throw new Error("No se encontró el elemento en el carrito");
    }

    public getTotalPrice(): number{
        let total = 0;
        this.productList.forEach((productWrapper)=>{
            total += productWrapper.getAmount() * productWrapper.getProduct().getPrecio();
        })

        return total;
    }

    public getList(): ProductWraper[]{
        return this.productList;
    }
}