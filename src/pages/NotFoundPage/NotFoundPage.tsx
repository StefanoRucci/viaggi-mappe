import { Link } from "react-router-dom";
import { Container } from "../../shared/ui/Container";

export function NotFoundPage() {
  return (
    <Container>
      <h1>404</h1>
      <p>Pagina non trovata.</p>
      <Link to="/">Torna alla home</Link>
    </Container>
  );
}
