import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { Button } from "@/components/ui/button";

export default function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = () => {
        login();
        navigate("/dashboard");
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] gap-4">
            <h1 className="text-3xl font-bold">Login</h1>
            <p className="text-muted-foreground">Klik tombol di bawah untuk simulasi login</p>
            <Button onClick={handleLogin}>Login</Button>
        </div>
    );
}