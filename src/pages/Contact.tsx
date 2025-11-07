import { ArrowLeft, MapPin, Phone, Mail, Clock, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { venues } from '@/data/venues';

export default function Contact() {
  const mapUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115252.83124217712!2d27.962014!3d-26.195246!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e950c68f0406a51%3A0x238ac9d9b1d34041!2sJohannesburg%2C%20South%20Africa!5e0!3m2!1sen!2sus!4v1234567890`;

  return (
    <div className="min-h-screen bg-subtle-gradient py-12">
      <div className="container mx-auto px-4">
        <Link to="/">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </Link>

        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Contact Us</h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Visit us at any of our three training centres across Johannesburg. We're here to help you start your
            learning journey.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {venues.map((venue) => (
            <Card key={venue.id} className="p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold mb-4 text-foreground">{venue.name}</h3>
              
              <div className="space-y-3 mb-4">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">{venue.address}</span>
                </div>
                
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                  <a href={`tel:${venue.phone}`} className="text-muted-foreground hover:text-accent">
                    {venue.phone}
                  </a>
                </div>
                
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                  <a href={`mailto:${venue.email}`} className="text-muted-foreground hover:text-accent">
                    {venue.email}
                  </a>
                </div>
                
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-muted-foreground">{venue.hours}</span>
                </div>
              </div>

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${venue.lat},${venue.lng}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" className="w-full">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Get Directions
                </Button>
              </a>
            </Card>
          ))}
        </div>

        <Card className="overflow-hidden">
          <div className="aspect-video w-full">
            <iframe
              src={mapUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Johannesburg Training Centres Map"
            />
          </div>
        </Card>

        <Card className="mt-6 p-8 bg-hero-gradient text-center">
          <h2 className="text-2xl font-bold text-primary-foreground mb-4">
            Need Help Choosing a Course?
          </h2>
          <p className="text-primary-foreground/90 mb-6 max-w-2xl mx-auto">
            Our team is ready to answer your questions and help you select the right courses for your goals.
          </p>
          <a href="mailto:contact@empoweringthenation.co.za">
            <Button variant="secondary" size="lg">
              <Mail className="mr-2 h-4 w-4" />
              Email Us
            </Button>
          </a>
        </Card>
      </div>
    </div>
  );
}
