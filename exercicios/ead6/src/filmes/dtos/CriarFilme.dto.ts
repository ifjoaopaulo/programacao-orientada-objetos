// Esse é um DTO muito simplista, quase que não dá pra chamar de DTO.
// Ele não faz validação, apenas recebe os dados do Body no POST.
// Não quis baixar o class-validator sem o professor pedir explicitamente, por isso deixei sem validação.
export class CriarFilmeDTO {
  titulo: string;
  ano: number;
  nota: number;
}
