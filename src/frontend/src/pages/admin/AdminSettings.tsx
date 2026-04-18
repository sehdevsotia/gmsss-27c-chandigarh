import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff, KeyRound, Save } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { AdminLayout } from "../../components/AdminLayout";
import { ProtectedRoute } from "../../components/ProtectedRoute";
import { useChangeAdminPassword } from "../../hooks/useBackend";
import { useAuthStore } from "../../store/authStore";

export default function AdminSettings() {
  const navigate = useNavigate();
  const logout = useAuthStore((s) => s.logout);
  const { mutateAsync: changePassword, isPending } = useChangeAdminPassword();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newUsername, setNewUsername] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!currentPassword.trim()) {
      setError("Current password is required.");
      return;
    }
    if (!newUsername.trim()) {
      setError("New username is required.");
      return;
    }
    if (!newPassword.trim()) {
      setError("New password is required.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("New passwords do not match.");
      return;
    }
    if (newPassword.length < 6) {
      setError("New password must be at least 6 characters.");
      return;
    }

    try {
      const success = await changePassword({
        currentPassword,
        newPassword,
        newUsername,
      });

      if (success) {
        toast.success("Credentials updated successfully. Please log in again.");
        logout();
        navigate({ to: "/admin/login" });
      } else {
        setError("Current password is incorrect. Please try again.");
      }
    } catch {
      setError("An error occurred. Please try again.");
    }
  }

  return (
    <ProtectedRoute>
      <AdminLayout title="Settings">
        <div className="max-w-lg">
          {/* Info banner */}
          <div className="rounded border border-accent/30 bg-accent/5 px-4 py-3 mb-6 flex items-start gap-3">
            <KeyRound
              className="w-5 h-5 mt-0.5 flex-shrink-0"
              style={{ color: "#c9a84c" }}
            />
            <div>
              <p className="text-sm font-semibold text-foreground">
                Change Admin Credentials
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Enter your current password to verify identity, then set a new
                username and password. You will be logged out after saving.
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-card border border-border rounded-lg p-6 shadow-sm space-y-5"
            data-ocid="settings-form"
          >
            {/* Current Password */}
            <div className="space-y-1.5">
              <Label htmlFor="currentPassword" className="text-sm font-medium">
                Current Password
              </Label>
              <div className="relative">
                <Input
                  id="currentPassword"
                  type={showCurrent ? "text" : "password"}
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Enter current password"
                  autoComplete="current-password"
                  data-ocid="input-current-password"
                  className="pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowCurrent((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  aria-label={showCurrent ? "Hide password" : "Show password"}
                >
                  {showCurrent ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-border" />

            {/* New Username */}
            <div className="space-y-1.5">
              <Label htmlFor="newUsername" className="text-sm font-medium">
                New Username
              </Label>
              <Input
                id="newUsername"
                type="text"
                value={newUsername}
                onChange={(e) => setNewUsername(e.target.value)}
                placeholder="Enter new username"
                autoComplete="username"
                data-ocid="input-new-username"
              />
            </div>

            {/* New Password */}
            <div className="space-y-1.5">
              <Label htmlFor="newPassword" className="text-sm font-medium">
                New Password
              </Label>
              <div className="relative">
                <Input
                  id="newPassword"
                  type={showNew ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter new password (min. 6 characters)"
                  autoComplete="new-password"
                  data-ocid="input-new-password"
                  className="pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowNew((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  aria-label={showNew ? "Hide password" : "Show password"}
                >
                  {showNew ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Confirm New Password */}
            <div className="space-y-1.5">
              <Label htmlFor="confirmPassword" className="text-sm font-medium">
                Confirm New Password
              </Label>
              <div className="relative">
                <Input
                  id="confirmPassword"
                  type={showConfirm ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter new password"
                  autoComplete="new-password"
                  data-ocid="input-confirm-password"
                  className="pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  aria-label={showConfirm ? "Hide password" : "Show password"}
                >
                  {showConfirm ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Error message */}
            {error && (
              <div
                className="rounded border border-destructive/40 bg-destructive/5 px-3 py-2 text-sm text-destructive"
                data-ocid="settings-error"
              >
                {error}
              </div>
            )}

            {/* Submit */}
            <Button
              type="submit"
              disabled={isPending}
              className="w-full font-semibold"
              style={{ background: "#1a3a6b", color: "#ffffff" }}
              data-ocid="settings-submit"
            >
              <Save className="w-4 h-4 mr-2" />
              {isPending ? "Saving..." : "Save Credentials"}
            </Button>
          </form>

          <p className="text-xs text-muted-foreground mt-4 text-center">
            After saving, you will be automatically logged out and redirected to
            the login page.
          </p>
        </div>
      </AdminLayout>
    </ProtectedRoute>
  );
}
