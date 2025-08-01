import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { youMayAlsoLike } from "@/lib/you-may-also-like";

interface YouMayAlsoLikeProps {
  sectionTitle?: string;
}

export const YouMayAlsoLike = ({ sectionTitle }: YouMayAlsoLikeProps) => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-4">{sectionTitle}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {youMayAlsoLike.map((item) => (
          <Card
            key={item.id}
            className="bg-white p-0 rounded-none shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
          >
            <CardContent className="bg-[#F7F8FA] flex items-center justify-center p-4">
              <img
                src={item.image}
                alt={item.name}
                className=" px-0 h-48 object-contain"
              />
            </CardContent>

            <CardFooter className="p-4">
              <h3 className="text-lg font-semibold">{item.name}</h3>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};
