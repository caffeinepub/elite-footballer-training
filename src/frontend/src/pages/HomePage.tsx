import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Dumbbell, Target, Zap, Apple } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(/assets/generated/hero-training.dim_1920x1080.png)',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-background" />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-black mb-6 text-white tracking-tight">
            TRAIN LIKE A <span className="text-accent-bright">PRO</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/90 font-medium">
            Master your technique, build your strength, and elevate your game with professional training routines
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/training">
              <Button size="lg" className="text-lg px-8 py-6 font-bold">
                Start Training
              </Button>
            </Link>
            <Link to="/routines">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 font-bold border-2 bg-white/10 backdrop-blur-sm text-white hover:bg-white/20">
                View Pro Routines
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-center mb-16">
            EVERYTHING YOU NEED TO <span className="text-accent-bright">EXCEL</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Link to="/training" className="group">
              <div className="bg-card border-2 border-border rounded-2xl p-8 hover:border-accent-bright transition-all hover:shadow-xl hover:-translate-y-1">
                <div className="w-16 h-16 bg-accent-bright/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Target className="w-8 h-8 text-accent-bright" />
                </div>
                <h3 className="text-2xl font-bold mb-3">Technical Skills</h3>
                <p className="text-muted-foreground">
                  Master ball control, shooting, and dribbling with expert exercises
                </p>
              </div>
            </Link>

            <Link to="/training/strength" className="group">
              <div className="bg-card border-2 border-border rounded-2xl p-8 hover:border-accent-bright transition-all hover:shadow-xl hover:-translate-y-1">
                <div className="w-16 h-16 bg-accent-bright/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Dumbbell className="w-8 h-8 text-accent-bright" />
                </div>
                <h3 className="text-2xl font-bold mb-3">Strength Training</h3>
                <p className="text-muted-foreground">
                  Build power, speed, and endurance with football-specific workouts
                </p>
              </div>
            </Link>

            <Link to="/routines" className="group">
              <div className="bg-card border-2 border-border rounded-2xl p-8 hover:border-accent-bright transition-all hover:shadow-xl hover:-translate-y-1">
                <div className="w-16 h-16 bg-accent-bright/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Zap className="w-8 h-8 text-accent-bright" />
                </div>
                <h3 className="text-2xl font-bold mb-3">Pro Routines</h3>
                <p className="text-muted-foreground">
                  Train like elite players with routines inspired by the best
                </p>
              </div>
            </Link>

            <Link to="/nutrition" className="group">
              <div className="bg-card border-2 border-border rounded-2xl p-8 hover:border-accent-bright transition-all hover:shadow-xl hover:-translate-y-1">
                <div className="w-16 h-16 bg-accent-bright/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Apple className="w-8 h-8 text-accent-bright" />
                </div>
                <h3 className="text-2xl font-bold mb-3">Nutrition Guide</h3>
                <p className="text-muted-foreground">
                  Fuel your performance with professional nutrition guidance
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-accent-bright/10 to-accent-bright/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            READY TO LEVEL UP?
          </h2>
          <p className="text-xl mb-8 text-muted-foreground">
            Start your journey to becoming a better footballer today
          </p>
          <Link to="/training">
            <Button size="lg" className="text-lg px-12 py-6 font-bold">
              Explore Training Library
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
