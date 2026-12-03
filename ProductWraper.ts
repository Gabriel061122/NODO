import { Product } from "./Product.ts";

export class ProductWraper {
    private amount: number;
    constructor(private product: Product) {
        this.amount = 1;
    }

    addAmount(){
        this.amount++;
    }

    restAmount(){
        this.amount--;
    }

    getProduct(): Product{
        return this.product;
    }

    getAmount(): number{
        return this.amount;
    }
}