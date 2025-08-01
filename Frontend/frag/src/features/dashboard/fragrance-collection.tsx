import { Card } from "@/components/ui/card";
import type { AzzaroFragrance } from "@/lib/fragrance";
import { PageStepper } from "@/components/shared/page-stepper";

interface FragranceCollectionProps {
  collection: AzzaroFragrance[];
}

export const FragranceCollection = ({
  collection,
}: FragranceCollectionProps) => {
  return (
    <section className="container mx-auto px-2 py-6">
      <div>
        <PageStepper
          // steps={[
          //   { label: "Home", path: "/" },
          //   { label: "Fragrance Collection", path: "/fragrance-collection" },
          // ]}
          brands="Azzaro"
        />
      </div>
      <h2 className="text-5xl font-gothic font-semibold mb-4 text-center">
        {}Collection
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {collection.map((fragrance) => (
          <div key={fragrance.id} className="flex flex-col items-center">
            <Card className="bg-white rounded-none aspect-square flex items-center justify-center p-6 shadow-sm hover:shadow-md transition">
              <img
                src={fragrance.image}
                alt={`${fragrance.id} logo`}
                className="max-w-full max-h-full object-fit"
                loading="lazy"
              />
            </Card>
            <p>{fragrance.id}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
