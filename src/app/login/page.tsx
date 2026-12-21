import { Header } from "@/components/Header";
import { AuthForm } from "@/components/AuthForm";

export const metadata = { title: "Log in — TourCraft" };

export default function Login() {
  return (<><Header /><main className="px-4 py-20"><AuthForm mode="login" /></main></>);
}
