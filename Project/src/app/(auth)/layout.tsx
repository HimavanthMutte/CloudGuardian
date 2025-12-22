import Image from "next/image";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen items-center justify-center p-4 bg-background">
      <div className="relative flex w-full max-w-4xl rounded-xl overflow-hidden border border-border">
          {children}
      </div>
    </div>
  );
}
