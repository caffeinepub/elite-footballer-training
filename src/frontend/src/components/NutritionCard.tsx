import { NutritionGuidance } from '../backend';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Apple, Droplets, Lightbulb } from 'lucide-react';

interface NutritionCardProps {
  guidance: NutritionGuidance;
}

export default function NutritionCard({ guidance }: NutritionCardProps) {
  return (
    <div className="bg-card border-2 border-border rounded-xl p-6 hover:border-accent-bright/50 transition-all">
      <h3 className="text-2xl font-black mb-4">{guidance.topic}</h3>

      <Accordion type="multiple" className="space-y-2">
        <AccordionItem value="tips" className="border-none">
          <AccordionTrigger className="text-sm font-bold hover:text-accent-bright">
            <div className="flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-accent-bright" />
              Key Tips ({guidance.tips.length})
            </div>
          </AccordionTrigger>
          <AccordionContent>
            <ul className="space-y-2 mt-2">
              {guidance.tips.map((tip, index) => (
                <li key={index} className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-accent-bright/10 text-accent-bright rounded-full flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </span>
                  <span className="text-sm text-muted-foreground pt-0.5">{tip}</span>
                </li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>

        {guidance.mealSuggestions && guidance.mealSuggestions.length > 0 && (
          <AccordionItem value="meals" className="border-none">
            <AccordionTrigger className="text-sm font-bold hover:text-accent-bright">
              <div className="flex items-center gap-2">
                <Apple className="w-4 h-4 text-accent-bright" />
                Meal Suggestions ({guidance.mealSuggestions.length})
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <ul className="space-y-2 mt-2">
                {guidance.mealSuggestions.map((meal, index) => (
                  <li key={index} className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 bg-accent-bright/10 text-accent-bright rounded-full flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </span>
                    <span className="text-sm text-muted-foreground pt-0.5">{meal}</span>
                  </li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
        )}

        {guidance.hydrationTips && guidance.hydrationTips.length > 0 && (
          <AccordionItem value="hydration" className="border-none">
            <AccordionTrigger className="text-sm font-bold hover:text-accent-bright">
              <div className="flex items-center gap-2">
                <Droplets className="w-4 h-4 text-accent-bright" />
                Hydration Tips ({guidance.hydrationTips.length})
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <ul className="space-y-2 mt-2">
                {guidance.hydrationTips.map((tip, index) => (
                  <li key={index} className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 bg-accent-bright/10 text-accent-bright rounded-full flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </span>
                    <span className="text-sm text-muted-foreground pt-0.5">{tip}</span>
                  </li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
        )}
      </Accordion>
    </div>
  );
}
