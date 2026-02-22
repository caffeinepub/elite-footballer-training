import { createRouter, createRoute, createRootRoute, RouterProvider, Outlet } from '@tanstack/react-router';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import TrainingLibrary from './pages/TrainingLibrary';
import BallControlExercises from './pages/BallControlExercises';
import ShootingExercises from './pages/ShootingExercises';
import DribblingExercises from './pages/DribblingExercises';
import StrengthExercises from './pages/StrengthExercises';
import ProfessionalRoutines from './pages/ProfessionalRoutines';
import RoutineDetail from './pages/RoutineDetail';
import NutritionGuidance from './pages/NutritionGuidance';

const rootRoute = createRootRoute({
  component: () => (
    <Layout>
      <Outlet />
    </Layout>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

const trainingLibraryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/training',
  component: TrainingLibrary,
});

const ballControlRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/training/ball-control',
  component: BallControlExercises,
});

const shootingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/training/shooting',
  component: ShootingExercises,
});

const dribblingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/training/dribbling',
  component: DribblingExercises,
});

const strengthRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/training/strength',
  component: StrengthExercises,
});

const routinesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/routines',
  component: ProfessionalRoutines,
});

const routineDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/routines/$routineName',
  component: RoutineDetail,
});

const nutritionRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/nutrition',
  component: NutritionGuidance,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  trainingLibraryRoute,
  ballControlRoute,
  shootingRoute,
  dribblingRoute,
  strengthRoute,
  routinesRoute,
  routineDetailRoute,
  nutritionRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
