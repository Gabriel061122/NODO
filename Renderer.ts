export interface Renderer{
    render(parentElement: Element): void
    build(): HTMLElement
}