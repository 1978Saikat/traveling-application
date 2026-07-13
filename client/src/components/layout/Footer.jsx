import Container from "../common/Container";

export default function Footer() {
  return (
    <footer className="border-t bg-gray-100">
      <Container>
        <div className="py-8 text-center text-gray-600">
          © {new Date().getFullYear()} TravelBook. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
