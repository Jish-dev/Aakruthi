import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[65vh] items-center justify-center bg-cream px-6 py-20 text-center">

      <div>
        <p className="font-display text-8xl text-primary">
          404
        </p>

        <h1 className="mt-6 font-display text-4xl">
          Page not found.
        </h1>

        <p className="mt-4 text-dark/60">
          The page you are looking for does not exist.
        </p>

        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-4 bg-primary px-6 py-4 text-sm text-white"
        >
          <ArrowLeft size={18} />
          Back to home
        </Link>
      </div>

    </section>
  );
}