import { Cart } from "./Cart.ts";
import { ProductWraper } from "./ProductWraper.ts";
import { Renderer } from "./Renderer.ts";

export class CartRenderer implements Renderer{
    private list: HTMLElement = document.createElement("ol");
    constructor(private cart: Cart, private parentElement: HTMLElement){

    }

    private append(list:HTMLElement){
        this.parentElement.appendChild(list)
    }

    public render(): void{
      let list = this.build()
      this.append(this.list)
    }

    private build() {
        for (let i of this.cart.getList()){

            let element = document.createElement("li");
            element.classList.add("cart-element");

            element.innerHTML = CartRenderer.buildProduct(i);

            this.list.appendChild(element);

        }
    }

    private static buildProduct(product: ProductWraper){
        
        let nombre= product.getProduct().getNombre()
        let imagen= product.getProduct().getImagen()
        let precio= product.getProduct().getPrecio()
        let cantidad= product.getAmount()

        let htmlCode = `
                            <div class='cart-element-image-container'>
                                <img src='${imagen}' class='cart-element-image'>
                            </div>
                            <div class='cart-element-info-container'>
                                <strong class="cart-element-name">
                                    <p>
                                        ${nombre}
                                    </p>
                                </strong>
                                <p class='cart-element-price'>
                                    ${precio}
                                </p>
                            </div>
                            <div class='counter'>
                              <button class='minus'>-</button>
                                <span>${cantidad}</span>
                              <button class='plus'>+</button>
                            </div>
                        `;
        return htmlCode;
    }

    private addEventPerProduct(){
      let productList = this.list.querySelectorAll(".cart-element");
      productList.forEach((element)=>{
        element.addEventListener("click", (e)=>{
          let i = e.target as HTMLElement;
          if (i.classList.contains("minus")){
            
        }
      })
    })
    }
}
