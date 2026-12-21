import { Header } from "@/components/Header";
import { PasswordForm } from "@/components/PasswordForm";

export const metadata = { title: "New password — TourCraft" };

export default function Reset() {
  return (<><Header /><main className="px-4 py-20"><PasswordForm mode="reset" /></main></>);
}
