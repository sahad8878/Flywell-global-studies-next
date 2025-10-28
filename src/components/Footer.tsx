"use client";

export const Footer = () => {
  return (
    <footer className="bg-muted/50 border-t py-12 px-4 md:px-10 lg:px-20 xl:px-24">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <img src="/assets/flywell-logo.png" alt="Flywell Global Studies" className="h-12 w-auto mb-4" />
            <p className="text-muted-foreground text-sm">
            Unlock Your Global Future with Flywell global studies
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#home" className="hover:text-primary transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Services</a></li>
              <li><a href="#destinations" className="hover:text-primary transition-colors">Destinations</a></li>
              <li><a href="#testimonials" className="hover:text-primary transition-colors">Testimonials</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Study Destinations</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>China</li>
              <li>United States</li>
              <li>United Kingdom</li>
              <li>Canada</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>+91 96569 37191</li>
              <li>flywellglobal@gmail.com</li>
              <li>Block road,Chemmad</li>
              <li>Malappuram, Kerala, India</li>
            </ul>
          </div>
        </div>
        <div className="border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Flywell Global Studies. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
