import { useAllNutritionGuidance } from '../hooks/useQueries';
import NutritionCard from '@/components/NutritionCard';
import { Loader2 } from 'lucide-react';

export default function NutritionGuidance() {
  const { data: guidance, isLoading, error } = useAllNutritionGuidance();

  return (
    <div className="py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl md:text-6xl font-black mb-4">
            NUTRITION <span className="text-accent-bright">GUIDANCE</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            Fuel your performance with professional nutrition advice
          </p>
        </div>

        {isLoading && (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-12 h-12 animate-spin text-accent-bright" />
          </div>
        )}

        {error && (
          <div className="bg-destructive/10 border border-destructive rounded-xl p-6 text-center">
            <p className="text-destructive font-semibold">Failed to load nutrition guidance</p>
          </div>
        )}

        {!isLoading && !error && guidance && guidance.length === 0 && (
          <div className="bg-muted/50 border-2 border-dashed border-border rounded-xl p-12 text-center">
            <p className="text-xl text-muted-foreground">
              No nutrition guidance available yet. Check back soon!
            </p>
          </div>
        )}

        {!isLoading && !error && guidance && guidance.length > 0 && (
          <div className="grid md:grid-cols-2 gap-6">
            {guidance.map((item) => (
              <NutritionCard key={item.topic} guidance={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
