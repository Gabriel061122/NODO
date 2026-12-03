import { Cart } from "./Cart.ts";
import { Renderer } from "./Renderer.ts";

export class CartRenderer implements Renderer{
    constructor(private cart: Cart){

    }

    public render(parentElement: HTMLElement){
        parentElement.appendChild(this.build())
    }

    public build(): HTMLElement {
        let list = document.createElement("ol");
        for (let i of this.cart.getList()){

            let element = document.createElement("li");
            element.classList.add("cart-element");

            let infoObject = {
                nombre: i.getProduct().getNombre(),
                precio: i.getProduct().getPrecio(),
                imagen: i.getProduct().getImagen()
            };

            element.innerHTML = CartRenderer.buildProduct(infoObject);

            list.appendChild(element);

        }

        return list;

        
    }

    public static buildProduct({nombre, precio, imagen}: {nombre: string, precio: number, imagen: string}){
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
                        `;
        return htmlCode;
    }
}