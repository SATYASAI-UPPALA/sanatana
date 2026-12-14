import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-amber-50 flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="text-8xl mb-6">🕉️</div>
        <h1 className="text-4xl font-bold text-gray-900 mb-3">Page Not Found</h1>
        <p className="text-gray-500 mb-8 leading-relaxed">
          Like the soul on its journey, this page has moved on. Let us guide you back to the path of wisdom.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="bg-orange-600 hover:bg-orange-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
          >
            Return Home
          </Link>
          <Link
            href="/gods"
            className="border border-orange-200 text-orange-600 hover:bg-orange-50 font-semibold px-6 py-3 rounded-xl transition-colors"
          >
            Explore Gods
          </Link>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm">
          {[
            ["Festivals", "/festivals"],
            ["Panchangam", "/panchangam"],
            ["Scriptures", "/scriptures"],
            ["Stories", "/stories"],
          ].map(([label, href]) => (
            <Link key={href} href={href} className="text-orange-600 hover:underline">
              {label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
