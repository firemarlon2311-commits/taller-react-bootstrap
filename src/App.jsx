import { Routes, Route } from "react-router-dom"

import MenuVertical from "./MenuVertical"
import InicioRB from "./InicioRB"
import CardRB from "./CardRB"

function App() {

  return (
    /* se ponen en fila */
    <div style={{display:"flex"}}>

      <MenuVertical/>
    {/*padding para espacio y width extremadamente alto para que se acerque mas al menuoption ya que no encontre otra solucion para acercarlo */}
      <div style={{padding:"30px", width:"300%"}}>

        <Routes>

          <Route path="/iniciorb" element={<InicioRB/>} />

          <Route path="/cardrb" element={<CardRB/>} />

        </Routes>

      </div>

    </div>

  )

}

export default App