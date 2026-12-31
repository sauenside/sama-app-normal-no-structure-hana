import { LoginRoute } from "@/routes/login";
import { createPageMetadata } from "@/shared/lib/metadata";

type LoginPageProps = {
  searchParams: Promise<{ from?: string }>;
};

export const generateMetadata = createPageMetadata("login");

const LoginPage = async ({ searchParams }: LoginPageProps) => <LoginRoute from={(await searchParams).from} />;

export default LoginPage;
