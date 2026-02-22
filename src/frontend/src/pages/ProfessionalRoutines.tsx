import { useAllProfessionalRoutines } from '../hooks/useQueries';
import RoutineCard from '@/components/RoutineCard';
import { Loader2 } from 'lucide-react';

export default function ProfessionalRoutines() {
  const { data: routines, isLoading, error } = useAllProfessionalRoutines();

  return (
    <div className="py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl md:text-6xl font-black mb-4">
            PROFESSIONAL <span className="text-accent-bright">ROUTINES</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            Train like the elite with routines inspired by the world's best players
          </p>
        </div>

        {isLoading && (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-12 h-12 animate-spin text-accent-bright" />
          </div>
        )}

        {error && (
          <div className="bg-destructive/10 border border-destructive rounded-xl p-6 text-center">
            <p className="text-destructive font-semibold">Failed to load routines</p>
          </div>
        )}

        {!isLoading && !error && routines && routines.length === 0 && (
          <div className="bg-muted/50 border-2 border-dashed border-border rounded-xl p-12 text-center">
            <p className="text-xl text-muted-foreground">
              No professional routines available yet. Check back soon!
            </p>
          </div>
        )}

        {!isLoading && !error && routines && routines.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {routines.map((routine) => (
              <RoutineCard key={routine.name} routine={routine} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
