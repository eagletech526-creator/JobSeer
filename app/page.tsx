import Hero from "@/components/features/Homepage/Hero";
import JobsFeed from "@/components/features/Homepage/JobFeed";
import { Button } from "@/components/ui/button";
import Container from "@/components/ui/Container";

export default async function Home() {
  return (
    <div>
      <Hero />
      <section>
        <Container>
          <div>
            <h2 className="text-2xl font-semibold">Latest Opportunities</h2>
          </div>
          <JobsFeed />
        </Container>
      </section>
    </div>
  );
}
