import { Link } from '@tanstack/react-router';
import CategoryCard from '@/components/CategoryCard';

export default function TrainingLibrary() {
  const categories = [
    {
      title: 'Ball Control',
      description: 'Master your first touch, close control, and ball manipulation techniques',
      icon: '/assets/generated/icon-ball-control.dim_256x256.png',
      path: '/training/ball-control',
      color: 'from-orange-500/20 to-orange-600/20',
    },
    {
      title: 'Shooting Technique',
      description: 'Improve power, accuracy, and finishing with professional shooting drills',
      icon: '/assets/generated/icon-shooting.dim_256x256.png',
      path: '/training/shooting',
      color: 'from-red-500/20 to-red-600/20',
    },
    {
      title: 'Dribbling',
      description: 'Develop agility, quick feet, and advanced dribbling moves',
      icon: '/assets/generated/icon-dribbling.dim_256x256.png',
      path: '/training/dribbling',
      color: 'from-green-500/20 to-green-600/20',
    },
    {
      title: 'Strength & Conditioning',
      description: 'Build explosive power, endurance, and football-specific fitness',
      icon: '/assets/generated/icon-strength.dim_256x256.png',
      path: '/training/strength',
      color: 'from-yellow-500/20 to-yellow-600/20',
    },
  ];

  return (
    <div className="py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl md:text-6xl font-black mb-4">
            TRAINING <span className="text-accent-bright">LIBRARY</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            Choose your focus area and start improving your game
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {categories.map((category) => (
            <Link key={category.path} to={category.path}>
              <CategoryCard {...category} />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
