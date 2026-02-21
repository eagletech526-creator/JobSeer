import UserJobList from "@/components/features/Dashboard/UserJobList";
import Container from "@/components/ui/Container";

export default function Dashboard() {
  return (
    <Container className="py-12">
      <UserJobList />
    </Container>
  );
}
