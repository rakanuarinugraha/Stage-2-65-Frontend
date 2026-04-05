import { Button } from "@/components/ui/button";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Favorites() {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] gap-4">
            <h1 className="text-3xl font-bold">❤️ Favorites</h1>
            <p className="text-muted-foreground">Login is required to access this page</p>
            <Button variant="destructive" onClick={handleLogout}>Logout</Button>
        </div>
    );
}