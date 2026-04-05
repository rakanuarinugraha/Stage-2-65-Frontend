import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "../contexts/AuthContext";

export default function Navbar() {
    const { isLoggedIn, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <nav className="flex items-center justify-between p-4 border-b bg-white shadow-sm">
            <h1 className="text-xl font-bold tracking-tighter">🎬 Movie List</h1>
            <div className="flex gap-4">
                <Button variant="ghost" asChild>
                    <Link to="/">Home</Link>
                </Button>
                {isLoggedIn ? (
                    <>
                        <Button variant="ghost" asChild>
                            <Link to="/favorites">Favorites</Link>
                        </Button>
                        <Button variant="destructive" onClick={handleLogout}>Logout</Button>
                    </>
                ) : (
                    <Button variant="default" asChild>
                        <Link to="/login">Login</Link>
                    </Button>
                )}
            </div>
        </nav>
    );
}