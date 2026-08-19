// Criação de um tipo chamado ButtonProps.
// Ele define quais propriedades (props) o componente Button pode receber.

type ButtonProps = {
    text: string; //Define o texto que será exibido dentro do botão
    type?: "button" | "submit"; // só recebe: "button" ou "submit".
};

// Declaração do componente Button.
export function Button({
    // Caso nenhuma propriedade "type" seja enviada,
    // o valor padrão será "button".
    text,
    type = "button",
}: ButtonProps) {
    return (
         // Cria um elemento HTML <button>.
        // O atributo "type" recebe o valor passado pelas props.
        <button type={type}>
            {text}
        </button>
    );
}