import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { fragrance, fragranceColor, scentNotes } from "@/data/fragrance";
import { Button } from "@/components/ui/button";
import { azzaroCollection } from "@/lib/fragrance";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
export const AllFragrance = () => {
  return (
    <section className="min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-black mb-8">Perfumes</h1>
          <Button>Add Perfume</Button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <div>
            <Accordion
              type="single"
              collapsible
              className="w-full"
              defaultValue="item-1"
            >
              <AccordionItem value="item-1">
                <AccordionTrigger className="w-full text-2xl">
                  Brand
                </AccordionTrigger>
                <AccordionContent className="flex flex-col gap-4 text-balance">
                  {fragrance.map((item) => (
                    <p>{item.name}</p>
                  ))}
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger className="w-full text-2xl">
                  Color
                </AccordionTrigger>
                <AccordionContent className="flex flex-col gap-4 text-balance">
                  {fragranceColor.map((item) => (
                    <p>{item}</p>
                  ))}
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger className="w-full text-2xl">
                  Scent Notes
                </AccordionTrigger>
                <AccordionContent className="flex flex-col gap-4 text-balance">
                  {scentNotes.map((item) => (
                    <p>{item}</p>
                  ))}
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          <div className="flex-1">
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {azzaroCollection.map((fragrance) => (
                <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer w-[231px] h-full rounded-none pt-0">
                  <CardContent className="p-0">
                    <div className="p-0 bg-[#F7F8FA]">
                      <img
                        src={fragrance.image}
                        alt={fragrance.id}
                        className="w-full h-48 object-contain p-6"
                      />
                    </div>
                    <CardFooter className="flex flex-col items-start">
                      <h3 className="font-semibold text-gray-900 ">
                        {fragrance.id}
                      </h3>
                      <p className="text-md text-gray-500">{fragrance.brand}</p>
                    </CardFooter>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
