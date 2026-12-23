import Container from "../components/ui/Container.jsx";
import Button from "../components/ui/Button.jsx";

export default function NotFound() {
  return (
    <Container className="py-24">
      <h1 className="text-4xl">Page not found</h1>
      <p className="mt-3 text-muted">The page you opened does not exist or has moved.</p>
      <Button to="/" className="mt-6">Back to home</Button>
    </Container>
  );
}
