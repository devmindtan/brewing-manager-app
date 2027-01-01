import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Beer, Loader2 } from "lucide-react";
import { loginAPI } from "@/services/login_API";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password) {
      setError("Nhập tên đăng nhập và mật khẩu");
      return;
    }
    setPending(true);
    setError("");
    try {
      const res = await loginAPI({ username: username.trim(), password });
      if (!res?.token) {
        setError(res?.message || "Sai tên đăng nhập hoặc mật khẩu");
        return;
      }
      localStorage.setItem("token", res.token);
      navigate("/");
    } catch (err) {
      const message = (err as { response?: { data?: { message?: string } } })
        .response?.data?.message;
      setError(message || "Không kết nối được tới server. Thử lại sau.");
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-canvas p-4">
      <div className="w-full max-w-sm">
        <p className="mb-6 flex items-center gap-2 font-semibold">
          <Beer className="size-5 text-primary" aria-hidden />
          Quản lý nấu bia
        </p>
        <form
          onSubmit={handleLogin}
          noValidate
          className="space-y-4 rounded-md border bg-card p-6"
        >
          <h1 className="text-xl font-semibold">Đăng nhập</h1>
          <div className="space-y-1.5">
            <Label htmlFor="username">Tên đăng nhập</Label>
            <Input
              id="username"
              name="username"
              autoComplete="username"
              autoFocus
              placeholder="Nhập tên đăng nhập"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              aria-invalid={!!error}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="password">Mật khẩu</Label>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="Nhập mật khẩu"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              aria-invalid={!!error}
            />
          </div>
          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
          <Button type="submit" className="w-full" disabled={pending}>
            {pending && <Loader2 className="size-4 animate-spin" aria-hidden />}
            Đăng nhập
          </Button>
        </form>
      </div>
    </div>
  );
}
