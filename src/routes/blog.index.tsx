import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { POSTS } from "@/content/posts";

const TITLE = "Blog IPTV Semestral — Guias de Economia, 4K H265 e Planos de 6 Meses";
const DESCRIPTION =
  "Artigos e tutoriais práticos da IPTV Semestral: quanto economizar em 6 meses, checklist do teste grátis, comparativo de planos e otimização 4K H265.";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/blog" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Artigos do Blog IPTV Semestral",
          itemListElement: POSTS.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/blog/${p.slug}`,
            name: p.title,
          })),
        }),
      },
    ],
  }),
  component: BlogIndex,
});

function BlogIndex() {
  return (
    <div className="pb-16">
      <div className="border-b border-[#DCE5F2] bg-white">
        <div className="container-page py-8">
          <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Blog" }]} />
          <div className="mt-8">
            <SectionHeading
              eyebrow="Central Editorial"
              title={
                <>
                  Guias e comparativos sobre <span className="gradient-text">IPTV Semestral</span>
                </>
              }
              description="Conteúdo técnico e transparente para economizar no plano de 6 meses, testar com critério e configurar sua rede para 4K H265."
            />
          </div>
        </div>
      </div>

      <section className="container-page pt-14">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {POSTS.map((post) => (
            <Link
              key={post.slug}
              to="/blog/$slug"
              params={{ slug: post.slug }}
              className="group nordic-card rounded-2xl overflow-hidden flex flex-col transition-all hover:-translate-y-1 hover:border-[#2563EB]/40"
            >
              <div className="aspect-[16/9] overflow-hidden bg-[#0A1628]">
                <img
                  src={post.image}
                  alt={post.imageAlt}
                  title={post.title}
                  loading="lazy"
                  decoding="async"
                  width={1200}
                  height={675}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                  {post.category}
                </span>
                <h2 className="mt-2 font-display text-lg font-bold leading-snug text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                  {post.title}
                </h2>
                <p className="mt-2 text-sm text-[#475569] line-clamp-3 flex-1">
                  {post.description}
                </p>
                <div className="mt-4 flex items-center gap-3 text-xs text-[#475569]">
                  <span>{new Date(post.date).toLocaleDateString("pt-BR", { timeZone: "UTC" })}</span>
                  <span aria-hidden="true">•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="size-3.5" aria-hidden="true" /> {post.readTime}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
