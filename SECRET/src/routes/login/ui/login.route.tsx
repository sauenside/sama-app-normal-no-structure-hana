import { LoginForm } from "@/features/login-form";
import { PROJECT_NAME } from "@/shared/config/project";
import "./login.css";

type LoginRouteProps = {
  // Куда шли до входа
  from?: string;
};

export const LoginRoute = ({ from }: LoginRouteProps) => (
  <div className="login">
    <div className="login-title">{PROJECT_NAME}</div>
    <LoginForm from={from} />
  </div>
);
