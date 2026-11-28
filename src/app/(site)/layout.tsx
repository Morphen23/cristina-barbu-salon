import ConditionalFooter from "@/components/ConditionalFooter";
import Header from "@/components/Header";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="site-shell flex min-h-full flex-1 flex-col">
      <Header />
      <main className="w-full min-w-0 flex-1">{children}</main>
      <ConditionalFooter />
    </div>
  );
}
