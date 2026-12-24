/* TOOLS PAGE: every tool of lib/tools.ts, same cards as on the home page */
import ToolGrid from "@/components/sections/ToolGrid";
import { TOOLS } from "@/lib/tools";
import PageHead from "./PageHead";
import PageNext from "./PageNext";

export default function ToolsPage() {
  return (
    <>
      <PageHead
        path="/tools"
        more="by Abdullah Al Noman"
        lead="A shelf for handy things: small tools that make building for the web quicker, collected in one place."
      />

      <section className="section shelf" aria-label="All tools">
        <ToolGrid tools={TOOLS} heading="h2" className="tools__grid--all" />
      </section>

      <PageNext path="/tools" />
    </>
  );
}
