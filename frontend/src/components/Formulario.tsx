import { useState } from "react";
import { Button } from "./Button";
import { cadastrarParticipante } from "../services/participanteService";

// DECLARAÇÃO DO COMPONENTE:
// cria se um estado: que é uma informação que pode mudar durante a execução,
// o use state esta definindo como que ele esse estado começara, no nosso caso está vazio.
// use state guarda o valor e set altera o valor.
export function Formulario() {
    const [nome, setNome] = useState(""); 
    const [email, setEmail] = useState("");

    async function handleSubmit( //função de envio de formulario
        e: React.FormEvent<HTMLFormElement> //evento(clicar no botao) gerado ao envio de um form
    ) {
        e.preventDefault(); //previne que os campos sejam apagados durantge o envio

        try {
            await cadastrarParticipante( //função do service 
                nome,
                email
            );

            alert(
                "Participante cadastrado com sucesso!"
            );

            setNome(""); //limpar os campos
            setEmail("");//limpar os campos
        } catch (error) {
            console.error(error);

            alert(
                "Erro ao cadastrar participante."
            );
        }
    }
        // função que será executada 
    return (
         // Cria um formulário HTML.
        // Quando ele for enviado, executará a função handleSubmit.
        <form onSubmit={handleSubmit}> 
            <div>
                <label htmlFor="nome">
                    Nome
                </label>

                <input
                    id="nome"
                    type="text"
                    value={nome}  // O valor exibido no input é o valor do estado "nome".
                     // Sempre que o usuário digita,
                    // o estado "nome" é atualizado.
                    onChange={(e) => 
                        setNome(e.target.value)
                    }
                    required
                />
            </div>

            <div>
                <label htmlFor="email">
                    E-mail
                </label>

                <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) =>
                        setEmail(e.target.value)
                    }
                    required
                />
            </div>
                    {/* componente */}
            <Button
                text="Cadastrar" 
                type="submit"
            />
        </form>
    );
}