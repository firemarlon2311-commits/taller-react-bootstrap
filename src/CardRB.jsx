// Estos componentes permiten crear tarjetas y botones con estilos de Bootstrap
import { Container, Card, Button } from "react-bootstrap"

function CardRB(){

  return(
  /*margen superior especifico */
    <Container className="mt-4" >
        
        {/* Card crea una tarjeta con estilo Bootstrap */}
        {/* style permite aplicar estilos personalizados */} 
        <Card style={{width:"300px"}}>
        
        {/* Card.Img muestra una imagen dentro de la tarjeta */}
        {/* variant="top" indica que la imagen va en la parte superior */}
        <Card.Img 
        variant="top"
        src="https://picsum.photos/300/200"></Card.Img> 

{/*  contiene el contenido principal de la tarjeta */}
        <Card.Body>

        {/*  define el título de la tarjeta */}
            <Card.Title>
             EJEMPLO
            </Card.Title>
            
             {/* muestra un texto descriptivo */}
            <Card.Text>
            Ejemplo Card Bootstrap
            </Card.Text>

{/* variant cambia el color del botón */}
          <Button variant="dark">Aceptar</Button>
          
          </Card.Body>
        </Card>
        </Container>

  )

}
export default CardRB;