import { Link } from "react-router-dom";
import Container from "../common/Container";
import Logo from "../common/Logo";
import { navigation } from "../../constants/navigation";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <Logo />

          <nav className="hidden md:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.id}
                to={item.path}
                className="text-gray-700 hover:text-sky-600"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex gap-3">
            <Link
              to="/login"
              className="rounded-lg border border-sky-600 px-4 py-2 text-sky-600"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="rounded-lg bg-sky-600 px-4 py-2 text-white"
            >
              Register
            </Link>
          </div>
        </div>
      </Container>
    </header>
  );
}
