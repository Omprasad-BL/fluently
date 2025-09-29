"use client"
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function NotFound() {

      const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4 text-center">
      {/* 🔽 Replace `YOUR_IMAGE_SRC_HERE` with your SVG/PNG */}
      <Image
        src="/404.svg" height={72} width={72}
        alt="Not Found Illustration"
        className="w-72 h-72 object-contain mb-6"
      />

      <h1 className="text-6xl font-extrabold text-gray-800 mb-2">404</h1>
      <h2 className="text-2xl font-semibold text-gray-700 mb-4">
        Oops! Page not found
      </h2>
      <p className="text-gray-500 mb-8">
        The page you’re looking for doesn’t exist or has been moved.
      </p>

      <Link
        href="/"
         onClick={() => router.back()}
        className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition"
      >
        Go Back
      </Link>
    </div>
  );
}
