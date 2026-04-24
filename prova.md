# Diário de estudos — registro e listagem


> Nesta prova você vai construir duas telas: uma para registrar sessões de estudo e outra para listar todos os registros. Os dados serão simulados com um array local, e a listagem usará `.map()` para renderizar os itens — reaproveitando os componentes já construídos nas aulas anteriores.


---

### Exercício 1 — Componente `CartaoRegistro`

Cada registro de estudo será exibido como um cartão reutilizável. Você vai criar o componente responsável por exibir as informações de uma única sessão de estudo.

**O que fazer:**

1. Crie o arquivo `src/componentes/CartaoRegistro.tsx`.
2. O componente deve receber as seguintes props:
   - `materia` — **obrigatória**, nome da matéria estudada.
   - `topico` — **obrigatório**, nome do tópico estudado.
   - `descricao` — **opcional**, breve descrição da sessão.
   - `data` — **obrigatória**, data do registro (use `string`, ex.: `"24/04/2025"`).
3. Renderize um cartão com `View` e `Text` exibindo todas as props.
4. A `descricao` **só deve ser renderizada quando for passada** — use `&&` dentro do JSX.
5. Não esqueça de importar `View`, `Text` e `StyleSheet` de `react-native`.

**Esqueleto a completar** (substitua os `???`):

```tsx
// src/componentes/CartaoRegistro.tsx
type CartaoRegistroProps = {
  ???
};

export default function CartaoRegistro( ??? ) {
  return (
    <View style={estilos.cartao}>
      ???
    </View>
  );
}

const estilos = StyleSheet.create({
  cartao: {
    backgroundColor: '#FFF',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  materia: {
    fontSize: 12,
    color: '#666',
    marginBottom: 2,
  },
  topico: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 4,
  },
  descricao: {
    fontSize: 14,
    color: '#555',
    marginBottom: 8,
  },
  data: {
    fontSize: 12,
    color: '#999',
    textAlign: 'right',
  },
});
```

**Critério de aceitação:** o componente renderiza matéria, tópico, data e — *somente quando passada* — a descrição. Sem `if` e sem variáveis intermediárias para JSX: use apenas `&&`.

---

### Exercício 2 — Tela `TelaRegistro`

Com o cartão pronto, você vai criar a tela que exibe a lista de registros de estudo, simulando os dados com um array local.

**O que fazer:**

1. Crie o arquivo `src/telas/TelaRegistro.tsx`.
2. No topo da tela, use o componente `Cabecalho` (criado nas aulas anteriores) passando `titulo` e, opcionalmente, `subtitulo`.
3. Declare um array local chamado `registros` com **pelo menos 4 itens**. Cada item deve conter:
   - `materia` — string com o nome da matéria.
   - `topico` — string com o nome do tópico.
   - `descricao` — string (deixe pelo menos 1 item sem esta propriedade para testar a renderização condicional).
   - `data` — string com a data no formato `"DD/MM/AAAA"`.
4. Use `.map()` para renderizar um `CartaoRegistro` para cada item do array. Lembre-se da prop `key`.
5. Adicione renderização condicional: se o array `registros` estiver vazio, exiba `<Text>Nenhum registro encontrado.</Text>` **no lugar** da lista. Escolha entre `&&` e ternário (`? :`) e **justifique sua escolha em um comentário no código**.

> ⚠️ **Atenção:** `registros.length` é um número. Se você escrever `{registros.length && ...}`, o `0` pode aparecer na tela quando a lista estiver vazia. Use `registros.length === 0` ou `registros.length > 0` para garantir um booleano.

**Critério de aceitação:** com itens no array, todos os cartões são exibidos — itens sem `descricao` não mostram espaço vazio. Com o array vazio, a mensagem "Nenhum registro encontrado." aparece no lugar da lista.

---

### Exercício 3 — Tela `TelaNovoRegistro`

Para fechar o fluxo do diário, você vai criar a tela de formulário que *simula* o cadastro de um novo registro — exibindo os campos de entrada e um botão, sem necessidade de persistência real.

**O que fazer:**

1. Crie o arquivo `src/telas/TelaNovoRegistro.tsx`.
2. No topo, use o componente `Cabecalho` com o título `"Novo registro"`.
3. Adicione os seguintes campos com `TextInput` de `react-native`:
   - **Nome da matéria** — campo de texto simples.
   - **Nome do tópico** — campo de texto simples.
   - **Descrição** — campo de texto com `multiline` e pelo menos 3 linhas de altura.
   - **Data** — campo de texto simples (não precisa de date picker; aceite texto livre, ex.: `"24/04/2025"`).
4. Adicione um botão "Salvar registro" usando `Button` ou `TouchableOpacity` de `react-native`. Ao pressionar, exiba um `Alert` com a mensagem `"Registro salvo com sucesso!"`.
5. Substitua o conteúdo de `App.tsx` para renderizar `TelaNovoRegistro` e teste no Expo.
6. Em seguida, troque para `TelaRegistro` e teste também a listagem.

**Critério de aceitação:** ao abrir a tela, os quatro campos estão visíveis com `placeholder` descritivo. Ao pressionar "Salvar registro", o `Alert` de confirmação é exibido. A tela usa o `Cabecalho` no topo.