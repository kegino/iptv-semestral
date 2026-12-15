import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Clock, ArrowLeft } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";
import { FaqAccordion } from "@/components/FaqAccordion";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { getPost, POSTS } from "@/content/posts";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Artigo não encontrado — IPTV Semestral" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const path = `/blog/${params.slug}`;
    return {
      ...pageMeta({
        title: `${loaderData.title} — Blog IPTV Semestral`,
        description: loaderData.description,
        path,
        image: loaderData.image,
        ogType: "article",
      }),
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: loaderData.title,
            description: loaderData.description,
            image: loaderData.image.startsWith("http")
              ? loaderData.image
              : `${SITE_URL}${loaderData.image}`,
            datePublished: loaderData.date,
            dateModified: loaderData.date,
            author: { "@type": "Organization", name: loaderData.author, url: SITE_URL },
            publisher: {
              "@type": "Organization",
              name: "IPTV Semestral",
              logo: { "@type": "ImageObject", url: `${SITE_URL}/favicon-512x512.png` },
            },
            mainEntityOfPage: `${SITE_URL}${path}`,
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
              { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
              {
                "@type": "ListItem",
                position: 3,
                name: loaderData.title,
                item: `${SITE_URL}${path}`,
              },
            ],
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: loaderData.faq.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        },
      ],
    };
  },
  component: PostPage,
  notFoundComponent: PostNotFound,
});

function PostNotFound() {
  return (
    <div className="container-page py-24 text-center">
      <h1 className="font-display text-4xl font-bold text-[#0F172A]">Artigo não encontrado</h1>
      <p className="mt-3 text-[#475569]">Continue explorando os guias oficiais da IPTV Semestral.</p>
      <Link
        to="/blog"
        className="mt-6 inline-flex items-center gap-2 font-semibold text-[#2563EB] hover:underline"
      >
        <ArrowLeft className="size-4" /> Voltar ao blog
      </Link>
    </div>
  );
}

function PostPage() {
  const post = Route.useLoaderData();
  const related = POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <article className="pb-16">
      <div className="border-b border-[#DCE5F2] bg-white">
        <div className="container-page py-8">
          <Breadcrumb
            items={[
              { label: "Início", to: "/" },
              { label: "Blog", to: "/blog" },
              { label: post.title },
            ]}
          />
          <header className="mx-auto mt-8 max-w-3xl">
            <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
              {post.category}
            </span>
            <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-[#0F172A] sm:text-5xl">
              {post.title}
            </h1>
            <p className="mt-4 text-lg text-[#475569] leading-relaxed">{post.description}</p>
            <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-[#475569]">
              <span className="font-medium text-[#0F172A]">{post.author}</span>
              <span aria-hidden="true">•</span>
              <span>{new Date(post.date).toLocaleDateString("pt-BR", { timeZone: "UTC" })}</span>
              <span aria-hidden="true">•</span>
              <span className="flex items-center gap-1">
                <Clock className="size-3.5" aria-hidden="true" /> {post.readTime}
              </span>
            </div>
          </header>
        </div>
      </div>

      <figure className="container-page mt-10">
        <div className="mx-auto max-w-4xl aspect-[16/9] overflow-hidden rounded-3xl border border-[#DCE5F2] bg-[#0A1628] shadow-md">
          <img
            src={post.image}
            alt={post.imageAlt}
            title={post.title}
            width={1200}
            height={675}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
      </figure>

      <div className="container-page mt-10">
        <div className="mx-auto max-w-3xl space-y-5 text-base sm:text-lg text-[#334155] leading-relaxed">
          {post.body.map((paragraph: string, i: number) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        {/* Dark Cobalt Conversion Banner */}
        <div className="mx-auto mt-14 max-w-3xl rounded-3xl bg-[#0A1628] p-8 sm:p-10 text-center text-white relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.35),transparent_60%)]"
          />
          <div className="relative">
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
              Pronto para testar o IPTV Semestral em 4K?
            </h2>
            <p className="mt-2 text-slate-300">
              Solicite seu teste grátis sem cartão ou garanta 6 meses de acesso por R$170 (R$28,33/mês).
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <WhatsAppButton
                keyword={`Teste IPTV Semestral via ${post.slug}`}
                label="Fazer Teste Grátis"
                variant="whatsapp"
              />
              <WhatsAppButton
                href={CHECKOUT_URL}
                keyword={`Assinatura IPTV Semestral via ${post.slug}`}
                label="Assinar 6 Meses — R$170"
                variant="primary"
              />
            </div>
          </div>
        </div>

        {/* Per-article FAQ */}
        <div className="mx-auto mt-14 max-w-3xl">
          <h2 className="font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
            Perguntas frequentes sobre este guia
          </h2>
          <div className="mt-6">
            <FaqAccordion items={post.faq} />
          </div>
        </div>

        {/* Related posts */}
        <div className="mx-auto mt-16 max-w-5xl">
          <h2 className="font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
            Continue lendo
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {related.map((p) => (
              <Link
                key={p.slug}
                to="/blog/$slug"
                params={{ slug: p.slug }}
                className="group nordic-card rounded-2xl overflow-hidden transition-all hover:-translate-y-1 hover:border-[#2563EB]/40"
              >
                <div className="aspect-[16/9] overflow-hidden bg-[#0A1628]">
                  <img
                    src={p.image}
                    alt={p.imageAlt}
                    title={p.title}
                    loading="lazy"
                    decoding="async"
                    width={1200}
                    height={675}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#2563EB]">
                    {p.category}
                  </span>
                  <h3 className="mt-1.5 font-display font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                    {p.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
