import { Exercise } from '../backend';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Package } from 'lucide-react';

interface ExerciseCardProps {
  exercise: Exercise;
  showNumber?: number;
}

export default function ExerciseCard({ exercise, showNumber }: ExerciseCardProps) {
  const getDifficultyColor = (difficulty: string) => {
    const lower = difficulty.toLowerCase();
    if (lower.includes('beginner') || lower.includes('easy')) return 'bg-green-500/10 text-green-700 dark:text-green-400';
    if (lower.includes('intermediate') || lower.includes('medium')) return 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-400';
    if (lower.includes('advanced') || lower.includes('hard')) return 'bg-red-500/10 text-red-700 dark:text-red-400';
    return 'bg-muted text-muted-foreground';
  };

  return (
    <div className="bg-card border-2 border-border rounded-xl p-6 hover:border-accent-bright/50 transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          {showNumber && (
            <div className="inline-flex items-center justify-center w-8 h-8 bg-accent-bright text-white rounded-lg font-bold text-sm mb-2">
              {showNumber}
            </div>
          )}
          <h3 className="text-xl font-bold mb-2">{exercise.name}</h3>
          <Badge className={getDifficultyColor(exercise.difficulty)}>
            {exercise.difficulty}
          </Badge>
        </div>
      </div>

      <p className="text-muted-foreground mb-4">{exercise.description}</p>

      {exercise.equipment && (
        <div className="flex items-center gap-2 mb-4 text-sm">
          <Package className="w-4 h-4 text-accent-bright" />
          <span className="font-medium">Equipment:</span>
          <span className="text-muted-foreground">{exercise.equipment}</span>
        </div>
      )}

      <Accordion type="single" collapsible>
        <AccordionItem value="steps" className="border-none">
          <AccordionTrigger className="text-sm font-bold hover:text-accent-bright">
            View Instructions ({exercise.steps.length} steps)
          </AccordionTrigger>
          <AccordionContent>
            <ol className="space-y-3 mt-2">
              {exercise.steps.map((step, index) => (
                <li key={index} className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-accent-bright/10 text-accent-bright rounded-full flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </span>
                  <span className="text-sm text-muted-foreground pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
