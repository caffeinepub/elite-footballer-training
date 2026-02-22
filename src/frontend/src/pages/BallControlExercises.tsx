import { ExerciseType } from '../backend';
import { useExercisesByType } from '../hooks/useQueries';
import ExerciseCard from '@/components/ExerciseCard';
import { Loader2 } from 'lucide-react';

export default function BallControlExercises() {
  const { data: exercises, isLoading, error } = useExercisesByType(ExerciseType.ballControl);

  return (
    <div className="py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-6 mb-12">
          <img
            src="/assets/generated/icon-ball-control.dim_256x256.png"
            alt="Ball Control"
            className="w-20 h-20 object-contain"
          />
          <div>
            <h1 className="text-4xl md:text-6xl font-black">
              BALL <span className="text-accent-bright">CONTROL</span>
            </h1>
            <p className="text-xl text-muted-foreground mt-2">
              Master your touch and ball manipulation
            </p>
          </div>
        </div>

        {isLoading && (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-12 h-12 animate-spin text-accent-bright" />
          </div>
        )}

        {error && (
          <div className="bg-destructive/10 border border-destructive rounded-xl p-6 text-center">
            <p className="text-destructive font-semibold">Failed to load exercises</p>
          </div>
        )}

        {!isLoading && !error && exercises && exercises.length === 0 && (
          <div className="bg-muted/50 border-2 border-dashed border-border rounded-xl p-12 text-center">
            <p className="text-xl text-muted-foreground">
              No ball control exercises available yet. Check back soon!
            </p>
          </div>
        )}

        {!isLoading && !error && exercises && exercises.length > 0 && (
          <div className="grid md:grid-cols-2 gap-6">
            {exercises.map((exercise) => (
              <ExerciseCard key={exercise.name} exercise={exercise} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
