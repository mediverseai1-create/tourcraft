import { Header } from "@/components/Header";
import { PasswordForm } from "@/components/PasswordForm";

export const metadata = { title: "Reset password — TourCraft" };

export default function Forgot() {
  return (<><Header /><main className="px-4 py-20"><PasswordForm mode="forgot" /></main></>);
}
