import { useParams, Link } from '@tanstack/react-router';
import { useProfessionalRoutine } from '../hooks/useQueries';
import ExerciseCard from '@/components/ExerciseCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Loader2, ArrowLeft, Clock, Target } from 'lucide-react';

export default function RoutineDetail() {
  const { routineName } = useParams({ from: '/routines/$routineName' });
  const { data: routine, isLoading, error } = useProfessionalRoutine(routineName);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-12 h-12 animate-spin text-accent-bright" />
      </div>
    );
  }

  if (error || !routine) {
    return (
      <div className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-destructive/10 border border-destructive rounded-xl p-6 text-center">
            <p className="text-destructive font-semibold mb-4">Routine not found</p>
            <Link to="/routines">
              <Button variant="outline">Back to Routines</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <Link to="/routines">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Routines
          </Button>
        </Link>

        <div className="bg-gradient-to-br from-accent-bright/10 to-accent-bright/5 border-2 border-accent-bright/20 rounded-2xl p-8 mb-12">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
            <div className="flex-1">
              <h1 className="text-4xl md:text-5xl font-black mb-3">{routine.name}</h1>
              <p className="text-xl text-muted-foreground mb-4">
                Inspired by <span className="font-bold text-accent-bright">{routine.inspiredBy}</span>
              </p>
              <p className="text-lg mb-6">{routine.description}</p>
              
              <div className="flex flex-wrap gap-3 mb-6">
                {routine.focusAreas.map((area) => (
                  <Badge key={area} variant="secondary" className="text-sm px-3 py-1">
                    {area}
                  </Badge>
                ))}
              </div>

              <div className="flex flex-wrap gap-6">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-accent-bright" />
                  <span className="font-semibold">{Number(routine.durationMinutes)} minutes</span>
                </div>
                <div className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-accent-bright" />
                  <span className="font-semibold">{routine.exercises.length} exercises</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-black mb-6">EXERCISES</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {routine.exercises.map((exercise, index) => (
              <div key={`${exercise.name}-${index}`}>
                <ExerciseCard exercise={exercise} showNumber={index + 1} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
