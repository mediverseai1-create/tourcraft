import { Header } from "@/components/Header";
import { AuthForm } from "@/components/AuthForm";

export const metadata = { title: "Sign up — TourCraft" };

export default function Signup() {
  return (<><Header /><main className="px-4 py-20"><AuthForm mode="signup" /></main></>);
}
