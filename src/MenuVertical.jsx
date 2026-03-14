import { Container } from "react-bootstrap"
import { Nav } from "react-bootstrap";
import { Navbar } from "react-bootstrap";
import { Link } from "react-router-dom"

function MenuVertical(){

  return(
 // Container organiza el contenido y lo centra dentro de la página
    <Container>

 
      {/* bg="dark" define el color de fondo oscuro */}
      {/* variant="dark" ajusta el color del texto para que sea visible */}
      {/* className="flex-column" organiza los elementos en forma vertical */}
      <Navbar 
      bg="dark" 
      variant="dark" 
      /*minheight= alto estimado, width: ancho estimado */
    /* vh= area visible de la ventana del navegador. */
      className="flex-column "
      style={{minHeight:"100vh", width:"200px"}}
      >

        {/* Navbar.Brand muestra el título o nombre del menú */}
        <Navbar.Brand>
          Menu
        </Navbar.Brand>

        <Nav className="flex-column">
        <Nav.Link>Inicio</Nav.Link>

          <Nav.Link as={Link} to="/iniciorb">
            InicioRB
          </Nav.Link>

          <Nav.Link as={Link} to="/cardrb">
            CardRB
          </Nav.Link>

        </Nav>

      </Navbar>

    </Container>

  )

}
export default MenuVertical;