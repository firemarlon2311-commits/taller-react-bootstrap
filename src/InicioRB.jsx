import { Container, Button } from "react-bootstrap"
 function InicioRB(){

  return(
/*margen superior especifico */
    <Container className="mt-4">

    {/* className permite aplicar clases de Bootstrap */}
    {/* text-success cambia el color del texto a verde */}
    <h1 className="text-success">
        React Bootstrap
    </h1>
    <Button variant="danger">
        Aceptar
    </Button>
    </Container>

  )

}
export default InicioRB;