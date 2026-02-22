import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Exercise {
    equipment?: string;
    difficulty: string;
    name: string;
    description: string;
    steps: Array<string>;
    exerciseType: ExerciseType;
}
export interface NutritionGuidance {
    topic: string;
    hydrationTips?: Array<string>;
    tips: Array<string>;
    mealSuggestions?: Array<string>;
}
export interface ProfessionalRoutine {
    inspiredBy: string;
    name: string;
    exercises: Array<Exercise>;
    description: string;
    durationMinutes: bigint;
    focusAreas: Array<string>;
}
export enum ExerciseType {
    shooting = "shooting",
    ballControl = "ballControl",
    strengthConditioning = "strengthConditioning",
    dribbling = "dribbling"
}
export interface backendInterface {
    addExercise(name: string, exerciseType: ExerciseType, description: string, steps: Array<string>, equipment: string | null, difficulty: string): Promise<void>;
    addNutritionGuidance(topic: string, tips: Array<string>, mealSuggestions: Array<string> | null, hydrationTips: Array<string> | null): Promise<void>;
    addProfessionalRoutine(name: string, inspiredBy: string, description: string, exercises: Array<Exercise>, durationMinutes: bigint, focusAreas: Array<string>): Promise<void>;
    getAllExercises(): Promise<Array<Exercise>>;
    getAllNutritionGuidance(): Promise<Array<NutritionGuidance>>;
    getAllProfessionalRoutines(): Promise<Array<ProfessionalRoutine>>;
    getExercise(name: string): Promise<Exercise>;
    getExercisesByType(exerciseType: ExerciseType): Promise<Array<Exercise>>;
    getNutritionGuidance(topic: string): Promise<NutritionGuidance>;
    getProfessionalRoutine(name: string): Promise<ProfessionalRoutine>;
}
