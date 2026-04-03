import AuthForm from "@/components/auth-form";
import Image from "next/image";

const LoginPage = () => {
  return (
    <main className="min-h-dvh w-full grid grid-cols-1 lg:grid-cols-2 ">
      {/* left  */}
      <div className="hidden lg:block bg-accent items-center justify-center">
        <Image
          src="/auth-image.avif"
          alt="login image"
          width={400}
          height={400}
          className="object-cover"
        />
      </div>

      {/* right */}
      <AuthForm />
    </main>
  );
};

export default LoginPage;
