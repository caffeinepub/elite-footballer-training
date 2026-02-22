import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import { ExerciseType, Exercise, ProfessionalRoutine, NutritionGuidance } from '../backend';

export function useExercisesByType(exerciseType: ExerciseType) {
  const { actor, isFetching } = useActor();

  return useQuery<Exercise[]>({
    queryKey: ['exercises', exerciseType],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getExercisesByType(exerciseType);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAllExercises() {
  const { actor, isFetching } = useActor();

  return useQuery<Exercise[]>({
    queryKey: ['exercises', 'all'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllExercises();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAllProfessionalRoutines() {
  const { actor, isFetching } = useActor();

  return useQuery<ProfessionalRoutine[]>({
    queryKey: ['routines', 'all'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllProfessionalRoutines();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useProfessionalRoutine(name: string) {
  const { actor, isFetching } = useActor();

  return useQuery<ProfessionalRoutine>({
    queryKey: ['routines', name],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.getProfessionalRoutine(name);
    },
    enabled: !!actor && !isFetching && !!name,
  });
}

export function useAllNutritionGuidance() {
  const { actor, isFetching } = useActor();

  return useQuery<NutritionGuidance[]>({
    queryKey: ['nutrition', 'all'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllNutritionGuidance();
    },
    enabled: !!actor && !isFetching,
  });
}
