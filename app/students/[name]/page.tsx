import Link from "next/link";

// Dynamic Routes and Custom 404 in Next.js week 26
export default async function StudentPage({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name } = await params;
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">Salam, {name}!</h1>
      <p className="mt-2 text-gray-600">Welcome to the student portal.</p>
      <Link
        href="/"
        className="mt-4 inline-block text-blue-600 underline hover:text-blue-800"
      >
        ← Back to Home
      </Link>
    </main>
  );
}
