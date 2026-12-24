import AuthForm from "@/components/AuthForm";
export default async function P({ searchParams }: { searchParams: Promise<{ plan?: string; notice?: string }> }) {
  const { plan, notice } = await searchParams;
  const valid = ["starter", "growth", "pro"].includes(plan ?? "") ? plan : undefined;
  return <AuthForm mode="signup" plan={valid} notice={notice === "link" ? "If you just confirmed your email, sign in to continue. Otherwise request a new link." : undefined} />;
}
