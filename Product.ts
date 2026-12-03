export class Product {

    private id: number;
    static counter: number = 0;

    constructor( 
        private nombre: string,
        private precio: number,
        private descripcion: string,
        private imagen: string
                ) 
    {
        this.id = Product.getCounter();
        Product.augmentCounter();
    }

    getNombre(): string 
    {
        return this.nombre;
    }

    getPrecio(): number
    {
        return this.precio;
    }

    getDescripcion(): string{
        return this.descripcion;
    }

    getImagen(): string{
        return this.imagen;
    }

    getId(): number{
        return this.id;
    }

    setNombre(nombre: string){
        this.nombre = nombre;
    }

    setPrecio(precio: number){
        this.precio = precio;
    }

    setDescripcion(descripcion: string){
        this.descripcion = descripcion;
    }

    setImagen(imagen: string){
        this.imagen = imagen;
    }

    public static getCounter(){
        return Product.counter;
    }

    public static augmentCounter(){
        Product.counter++;
    }
}

