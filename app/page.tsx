import Texto from "./src/componentes/texto"
import Lista from "./src/componentes/lista"
import Tabela from "./src/componentes/tabela"
import produtos from "@/data/produtos.json";

export default function Home() {
  return (
  <main>
    <Texto/>
    <Lista/>
    <Tabela produtos={produtos}/>
    
  </main>

  );
}
  