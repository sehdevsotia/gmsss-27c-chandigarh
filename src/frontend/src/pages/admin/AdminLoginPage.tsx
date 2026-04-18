import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useActor } from "@caffeineai/core-infrastructure";
import { useNavigate } from "@tanstack/react-router";
import { AlertCircle, Loader2, Shield } from "lucide-react";
import { useState } from "react";
import { createActor } from "../../backend";
import { Layout } from "../../components/Layout";
import { useAuthStore } from "../../store/authStore";

export default function AdminLoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { actor, isFetching } = useActor(createActor);
  const login = useAuthStore((s) => s.login);
  const navigate = useNavigate();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!actor) {
      setError("Connecting to server, please wait a moment and try again.");
      return;
    }

    setIsLoading(true);
    try {
      const ok = await actor.verifyAdmin(username, password);
      if (ok) {
        login(true);
        navigate({ to: "/admin" });
      } else {
        setError("Invalid username or password.");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("Login failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  const busy = isLoading || isFetching;

  return (
    <Layout noFooter>
      <div className="min-h-[calc(100vh-120px)] flex items-center justify-center bg-muted/30 py-12 px-4">
        <div className="w-full max-w-sm">
          <div className="bg-card border border-border rounded shadow-card-lg p-8">
            <div className="flex flex-col items-center mb-7">
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-3">
                <Shield className="w-7 h-7 text-primary" />
              </div>
              <h1 className="font-display text-2xl font-bold text-primary">
                Admin Login
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                GMSSS Sector 27C — Admin Panel
              </p>
            </div>

            {isFetching && (
              <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mb-4">
                <Loader2 className="w-4 h-4 animate-spin" />
                Connecting to server…
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
              data-ocid="admin-login-form"
            >
              <div className="space-y-1.5">
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  type="text"
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin"
                  required
                  data-ocid="admin-username-input"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  data-ocid="admin-password-input"
                />
              </div>

              {error && (
                <div className="flex items-center gap-2 text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded px-3 py-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  {error}
                </div>
              )}

              <Button
                type="submit"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                disabled={busy || !actor}
                data-ocid="admin-login-submit"
              >
                {busy ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Signing in…
                  </span>
                ) : (
                  "Sign In"
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  );
}
