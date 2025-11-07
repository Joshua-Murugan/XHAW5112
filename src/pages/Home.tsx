import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { BookOpen, Users, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '@/assets/logo.png';

export default function Home() {
  return (
    <div className="min-h-screen bg-subtle-gradient">
      {/* Hero Section */}
      <section className="relative bg-hero-gradient py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjEpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <img 
              src={logo} 
              alt="Empowering the Nation Logo" 
              className="w-48 h-48 mx-auto mb-6 object-contain drop-shadow-2xl" 
            />
            <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-6">
              Empowering the Nation
            </h1>
            <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 leading-relaxed">
              Transform lives through skills development and training
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/six-month-courses">
                <Button size="lg" variant="secondary" className="w-full sm:w-auto shadow-accent-glow">
                  Explore Six-Month Courses
                </Button>
              </Link>
              <Link to="/six-week-courses">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto bg-primary-foreground/10 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/20"
                >
                  View Six-Week Courses
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">Our Story</h2>
            <Card className="p-8 md:p-12 bg-card">
              <p className="text-lg text-card-foreground leading-relaxed mb-6">
                Empowering the Nation was established in 2018 and offers courses in Johannesburg. Hundreds of
                domestic workers and gardeners have been trained on both the six-month long Learnerships and
                six-week Short Skills Training Programmes to empower themselves and provide more marketable skills.
              </p>
              <p className="text-lg text-card-foreground leading-relaxed">
                We believe that everyone deserves the opportunity to develop their skills and create a better
                future for themselves and their families. Our courses are designed to be accessible, practical,
                and directly applicable to real-world employment opportunities.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">Why Choose Us</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-4">
                <BookOpen className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-card-foreground">Comprehensive Curriculum</h3>
              <p className="text-muted-foreground">
                Our courses cover essential skills with practical, hands-on training that prepares you for
                real-world employment.
              </p>
            </Card>

            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center p-3 bg-accent/10 rounded-full mb-4">
                <Users className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-card-foreground">Experienced Instructors</h3>
              <p className="text-muted-foreground">
                Learn from industry professionals who bring years of practical experience and passion for
                teaching.
              </p>
            </Card>

            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-4">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-card-foreground">Recognized Certification</h3>
              <p className="text-muted-foreground">
                Receive certifications that are valued by employers and open doors to new opportunities.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <Card className="p-8 md:p-12 bg-hero-gradient text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Explore our courses and take the first step towards a brighter future. Calculate your fees and get
              started today.
            </p>
            <Link to="/calculate-fees">
              <Button size="lg" variant="secondary" className="shadow-accent-glow">
                Calculate Course Fees
              </Button>
            </Link>
          </Card>
        </div>
      </section>
    </div>
  );
}
