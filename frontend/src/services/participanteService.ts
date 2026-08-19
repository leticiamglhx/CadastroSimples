import axios from "axios"; //biblioteca para usar requisições http

// Endereço base da API.
const api = axios.create({
    baseURL: "http://localhost:3000",
});

// Exporta a função para que ela possa ser utilizada
// em outros arquivos da aplicação.
export async function cadastrarParticipante(
    nome: string,
    email: string
) {
     // Envia uma requisição HTTP do tipo POST.
    // O await faz a função aguardar a resposta do servidor
    // antes de continuar a execução.
    const response = await api.post(
        "/participantes",
        {
            nome,
            email,
        }
    );
     // Retorna apenas os dados enviados pelo backend.

    return response.data;
}