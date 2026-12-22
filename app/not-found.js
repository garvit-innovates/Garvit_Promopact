import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/common/Container";
import { Button } from "@/components/common/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[65vh] items-center bg-[#080B12] py-20">
      <Container className="text-center">
        <p className="font-display text-6xl font-semibold text-[#55B6FF]/80 sm:text-7xl">
          404
        </p>
        <h1 className="mt-4 font-display text-2xl font-semibold text-[#F5F7FA] sm:text-3xl">
          Page not found
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-[#929EAE]">
          The page or product route you requested does not exist or may have
          been moved.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/" variant="primary" size="md">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Button>
          <Button href="/products" variant="secondary" size="md">
            <span>Browse Products</span>
          </Button>
        </div>
      </Container>
    </section>
  );
}
