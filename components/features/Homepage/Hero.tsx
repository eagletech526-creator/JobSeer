import Container from "@/components/ui/Container";

const Hero = () => {
  return (
    <section className="bg-linear-to-b from-muted/50 to-background">
      <Container className="min-h-[400px] grid items-center ">
        <div className="max-w-3xl text-center mx-auto">
          <h1 className="text-3xl md:text-5xl lg:text-7xl font-black mb-6 tracking-tighter">
            Find Your Dream Job
          </h1>
          <p className="text-lg text-muted-foreground lg:text-xl text-balance">
            Connect with top employers and discover your next career opportunity
            that matches your talent.
          </p>
        </div>
      </Container>
    </section>
  );
};

export default Hero;
