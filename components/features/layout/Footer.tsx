import Container from "@/components/ui/Container";
import { Github, Linkedin, Twitter } from "lucide-react";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="border-t bg-muted/50 ">
      <Container className="px-4 py-12 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <h3 className="mb-3 text-lg font-semibold">JobSeer</h3>
            <p className="text-sm text-muted-foreground max-w-md">
              Connecting Talented professionals with innovative companies. Find
              your next career opportunity or discover exceptional talents.
            </p>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href={"/"}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  About us
                </Link>
              </li>

              <li>
                <Link
                  href={"/"}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Contact
                </Link>
              </li>

              <li>
                <Link
                  href={"/"}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href={"/"}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Privacy Policy
                </Link>
              </li>

              <li>
                <Link
                  href={"/"}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Terms Of Service
                </Link>
              </li>

              <li>
                <Link
                  href={"/"}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Cookies Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-4 border-t pt-8">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} JobSeer. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link
              href={"https://www.linkedin.com/in/godwill-fomekong-057689380"}
              target="_blank"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              <Linkedin className="w-5 h-5" />
            </Link>

            <Link
              href={"/"}
              target="_blank"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              <Twitter className="w-5 h-5" />
            </Link>

            <Link
              href={"https://github.com/eagletech526-creator"}
              target="_blank"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              <Github className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
