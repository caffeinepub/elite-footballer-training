import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Text "mo:core/Text";

actor {
  // Exercise Types
  type ExerciseType = {
    #ballControl;
    #shooting;
    #dribbling;
    #strengthConditioning;
  };

  // Exercise Structure
  type Exercise = {
    name : Text;
    exerciseType : ExerciseType;
    description : Text;
    steps : [Text];
    equipment : ?Text;
    difficulty : Text;
  };

  module Exercise {
    public func compare(a : Exercise, b : Exercise) : Order.Order {
      Text.compare(a.name, b.name);
    };
  };

  // Professional Routine Structure
  type ProfessionalRoutine = {
    name : Text;
    inspiredBy : Text;
    description : Text;
    exercises : [Exercise];
    durationMinutes : Nat;
    focusAreas : [Text];
  };

  // Nutrition Guidance
  type NutritionGuidance = {
    topic : Text;
    tips : [Text];
    mealSuggestions : ?[Text];
    hydrationTips : ?[Text];
  };

  // Persistent State
  let exerciseMap = Map.empty<Text, Exercise>();
  let routinesMap = Map.empty<Text, ProfessionalRoutine>();
  let nutritionMap = Map.empty<Text, NutritionGuidance>();

  // Add Exercise (Admin Function)
  public shared ({ caller }) func addExercise(
    name : Text,
    exerciseType : ExerciseType,
    description : Text,
    steps : [Text],
    equipment : ?Text,
    difficulty : Text,
  ) : async () {
    let exercise : Exercise = {
      name;
      exerciseType;
      description;
      steps;
      equipment;
      difficulty;
    };
    exerciseMap.add(name, exercise);
  };

  // Add Professional Routine (Admin Function)
  public shared ({ caller }) func addProfessionalRoutine(
    name : Text,
    inspiredBy : Text,
    description : Text,
    exercises : [Exercise],
    durationMinutes : Nat,
    focusAreas : [Text],
  ) : async () {
    let routine : ProfessionalRoutine = {
      name;
      inspiredBy;
      description;
      exercises;
      durationMinutes;
      focusAreas;
    };
    routinesMap.add(name, routine);
  };

  // Add Nutrition Guidance (Admin Function)
  public shared ({ caller }) func addNutritionGuidance(
    topic : Text,
    tips : [Text],
    mealSuggestions : ?[Text],
    hydrationTips : ?[Text],
  ) : async () {
    let guidance : NutritionGuidance = {
      topic;
      tips;
      mealSuggestions;
      hydrationTips;
    };
    nutritionMap.add(topic, guidance);
  };

  // Get Exercise by Name
  public query ({ caller }) func getExercise(name : Text) : async Exercise {
    switch (exerciseMap.get(name)) {
      case (null) { Runtime.trap("Exercise not found") };
      case (?exercise) { exercise };
    };
  };

  // Get All Exercises
  public query ({ caller }) func getAllExercises() : async [Exercise] {
    exerciseMap.values().toArray().sort();
  };

  // Get Exercises by Type
  public query ({ caller }) func getExercisesByType(exerciseType : ExerciseType) : async [Exercise] {
    let filtered = exerciseMap.values().filter(
      func(ex) { ex.exerciseType == exerciseType }
    );
    filtered.toArray();
  };

  // Get Professional Routine by Name
  public query ({ caller }) func getProfessionalRoutine(name : Text) : async ProfessionalRoutine {
    switch (routinesMap.get(name)) {
      case (null) { Runtime.trap("Routine not found") };
      case (?routine) { routine };
    };
  };

  // Get All Professional Routines
  public query ({ caller }) func getAllProfessionalRoutines() : async [ProfessionalRoutine] {
    routinesMap.values().toArray();
  };

  // Get Nutrition Guidance by Topic
  public query ({ caller }) func getNutritionGuidance(topic : Text) : async NutritionGuidance {
    switch (nutritionMap.get(topic)) {
      case (null) { Runtime.trap("Nutrition guidance not found") };
      case (?guidance) { guidance };
    };
  };

  // Get All Nutrition Guidance
  public query ({ caller }) func getAllNutritionGuidance() : async [NutritionGuidance] {
    nutritionMap.values().toArray();
  };
};
