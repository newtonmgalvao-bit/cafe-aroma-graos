export default function Tabela ({produtos}) {
    return (
        <section id="tabela">
            <table border="3"> 
                <thead>
                    <tr>
                    <th>ID</th>
                    <th>Nome</th>
                    <th>Preço</th>
                    <th>Quantidade</th>
                 </tr>

              </thead>
              <tbody>
                {produtos.map((produto) => (
                    <tr key={produto.id}>
                    <td>{produto.id}</td>
                    <td>{produto.nome}</td>
                    <td>{produto.preco}</td>
                    <td>{produto.qtde}</td>
                 </tr>
                ))}              
                </tbody>
            </table>
        </section>
    )}    