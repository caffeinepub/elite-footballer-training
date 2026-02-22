import { useNavigate } from '@tanstack/react-router';
import { ProfessionalRoutine } from '../backend';
import { Badge } from '@/components/ui/badge';
import { Clock, Target, ArrowRight } from 'lucide-react';

interface RoutineCardProps {
  routine: ProfessionalRoutine;
}

export default function RoutineCard({ routine }: RoutineCardProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate({
      to: '/routines/$routineName',
      params: { routineName: routine.name },
    });
  };

  return (
    <div
      onClick={handleClick}
      className="group bg-card border-2 border-border rounded-xl p-6 hover:border-accent-bright transition-all hover:shadow-xl hover:-translate-y-1 cursor-pointer h-full flex flex-col"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-2xl font-black mb-2 group-hover:text-accent-bright transition-colors">
            {routine.name}
          </h3>
          <p className="text-sm text-muted-foreground mb-3">
            Inspired by <span className="font-bold text-accent-bright">{routine.inspiredBy}</span>
          </p>
        </div>
        <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-accent-bright group-hover:translate-x-1 transition-all flex-shrink-0" />
      </div>

      <p className="text-muted-foreground mb-4 flex-1">{routine.description}</p>

      <div className="flex flex-wrap gap-2 mb-4">
        {routine.focusAreas.slice(0, 3).map((area) => (
          <Badge key={area} variant="secondary" className="text-xs">
            {area}
          </Badge>
        ))}
        {routine.focusAreas.length > 3 && (
          <Badge variant="secondary" className="text-xs">
            +{routine.focusAreas.length - 3}
          </Badge>
        )}
      </div>

      <div className="flex items-center gap-4 text-sm pt-4 border-t border-border">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-accent-bright" />
          <span className="font-semibold">{Number(routine.durationMinutes)} min</span>
        </div>
        <div className="flex items-center gap-2">
          <Target className="w-4 h-4 text-accent-bright" />
          <span className="font-semibold">{routine.exercises.length} exercises</span>
        </div>
      </div>
    </div>
  );
}
