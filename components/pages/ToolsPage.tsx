/* TOOLS PAGE: every tool of lib/tools.ts, same cards as on the home page, and a search box for them (lib/site/tool-search.ts) */
import ToolGrid from "@/components/sections/ToolGrid";
import SearchField from "@/components/site/SearchField";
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
      >
        <search className="toolfind">
          <SearchField label="Search tools" spellCheck={false} enterKeyHint="search" data-toolfind="" />
          <p className="visually-hidden" role="status" data-toolfind-status="" />
        </search>
      </PageHead>

      <section className="section shelf" aria-label="All tools">
        <ToolGrid tools={TOOLS} heading="h2" className="tools__grid--all" />
        <p className="tgrid__empty shelf__empty" hidden data-toolfind-empty="">No tool matches that yet. Try another word, like “image” or “css”.</p>
      </section>

      <PageNext path="/tools" />
    </>
  );
}
