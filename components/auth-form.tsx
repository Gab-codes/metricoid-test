"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeClosed } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

const AuthForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });
      if (res.ok) {
        router.push("/admin/dashboard");
      } else {
        toast.error("Invalid credentials");
      }
    } catch (error) {
      toast.error("Something went wrong:" + error);
    }

    setLoading(false);
  };

  return (
    <div className="p-4 flex flex-col justify-center items-center">
      <h1 className="text-3xl font-bold">Admin Login</h1>
      <form className="flex flex-col gap-4 mt-8 w-md">
        {/* email  */}
        <div className="flex flex-col gap-2 ">
          <Label htmlFor="email">Email</Label>
          <Input
            name="email"
            type="email"
            placeholder="doe@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            className="py-5"
          />
        </div>

        {/* password  */}
        <div className="flex flex-col gap-2 ">
          <Label htmlFor="password">Password</Label>
          <div className="relative">
            <Input
              name="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              type={showPassword ? "text" : "password"}
              className="py-5"
            />

            <button
              type="button"
              className="absolute -translate-y-1/2 top-1/2 right-2"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? (
                <Eye className="size-5" />
              ) : (
                <EyeClosed className="size-5" />
              )}
            </button>
          </div>
        </div>

        {/* submit button  */}
        <Button
          type="submit"
          onClick={() => handleLogin()}
          className="font-semibold"
          disabled={loading}
        >
          {loading ? "Loading..." : "Login"}
        </Button>
      </form>
    </div>
  );
};

export default AuthForm;
