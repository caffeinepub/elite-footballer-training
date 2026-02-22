import { ArrowRight } from 'lucide-react';

interface CategoryCardProps {
  title: string;
  description: string;
  icon: string;
  color: string;
}

export default function CategoryCard({ title, description, icon, color }: CategoryCardProps) {
  return (
    <div className="group relative overflow-hidden bg-card border-2 border-border rounded-2xl p-8 hover:border-accent-bright transition-all hover:shadow-xl hover:-translate-y-1 cursor-pointer">
      <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-100 transition-opacity`} />
      
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-6">
          <img src={icon} alt={title} className="w-16 h-16 object-contain" />
          <ArrowRight className="w-6 h-6 text-muted-foreground group-hover:text-accent-bright group-hover:translate-x-1 transition-all" />
        </div>
        
        <h3 className="text-2xl font-black mb-3">{title}</h3>
        <p className="text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}
