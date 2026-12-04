import { ProductWraper } from "./ProductWraper";

export class ProductRenderer{
    private htmlCode:string = "";
    constructor(private product: ProductWraper){

    }

    private buildProduct(){
        
        let product = this.product;

        let nombre= product.getProduct().getNombre();
        let imagen= product.getProduct().getImagen();
        let precio= product.getProduct().getPrecio();
        let cantidad= product.getAmount();
        let id = product.getProduct().getId();

        this.htmlCode = `
                            <div class='cart-element-image-container' >
                                <img src='${imagen}' class='cart-element-image'>
                            </div>
                            <div class='cart-element-info-container'>
                                <strong class="cart-element-name">
                                    <p>
                                        ${nombre}
                                    </p>
                                </strong>
                                <span class='cart-element-price'>
                                    ${precio}
                                </span>
                                <span class='cart-element-total-price'>
                                    ${cantidad * precio}
                                </span>
                            </div>
                            <div class='counter'>
                              <button class='minus'>-</button>
                                <span>${cantidad}</span>
                              <button class='plus'>+</button>
                            </div>
                        `;

        let element = document.createElement("li");
        element.innerHTML = this.htmlCode;
        element.id = id + "";

        return element;
    }

    private reRender(){
        
    }


}

