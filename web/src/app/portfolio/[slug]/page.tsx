import { ArrowLeft, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/portfolio/gallery";
import { Cta } from "@/components/sections/cta";
import { PageHero } from "@/components/sections/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button-link";
import { getProject, projects, works } from "@/data/portfolio";
import { services } from "@/data/services";
import { projectSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return buildMetadata({
    title: `${p.title}: ${p.type}`,
    description: `${p.summary} مشروع من أعمال العالمية للدعاية والإعلان.`,
    focusKeyword: p.type,
    path: `/portfolio/${p.slug}`,
    ogImage: "/og/portfolio.jpg",
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const items = works.filter((w) => w.project.slug === slug);
  const service = services.find((s) => s.category === project.category) ?? services.find((s) => s.slug === "social-media-design");
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <>
      <JsonLd data={projectSchema(project)} />
      <PageHero title={project.title} label={project.type} crumbs={[{ name: "أعمالنا", path: "/portfolio" }, { name: project.title, path: `/portfolio/${slug}` }]}>
        <p className="mt-6 max-w-2xl text-lead text-muted">{project.summary}</p>
        {project.url && <ButtonLink href={project.url} className="mt-8">افتح الموقع<ExternalLink className="size-5" aria-hidden="true" /></ButtonLink>}
      </PageHero>
      <section aria-label="تفاصيل المشروع" className="bg-white pt-14 pb-16 lg:pt-20">
        <div className="wrap grid gap-10 lg:grid-cols-[1.7fr_1fr] lg:gap-20">
          <div>
            <h2 className="text-title">فكرة المشروع</h2>
            {project.details.map((d) => <p key={d} className="mt-5 max-w-2xl text-lead text-muted">{d}</p>)}
          </div>
          <dl className="grid content-start gap-5">
            <div className="border-t-2 border-ink pt-4"><dt className="font-semibold">العميل</dt><dd className="text-muted">{project.client}</dd></div>
            <div className="border-t-2 border-ink pt-4"><dt className="font-semibold">ما نفذناه</dt><dd className="text-muted">{project.scope.join("، ")}</dd></div>
            {service && <div className="border-t-2 border-ink pt-4"><dt className="font-semibold">الخدمة</dt><dd><Link href={service.seo.path} className="inline-block py-1 underline underline-offset-4">{service.name}</Link></dd></div>}
          </dl>
        </div>
        <div className="wrap mt-14"><Gallery items={items} showProjectLink={false} /></div>
        {next && (
          <div className="wrap">
            <Link href={`/portfolio/${next.slug}`} className="group flex items-center justify-between gap-6 mt-6 border-t-2 border-ink pt-7">
              <span><span className="block text-muted">المشروع التالي</span><span className="text-title font-bold">{next.title}</span></span>
              <ArrowLeft className="size-9 shrink-0 transition-transform duration-300 group-hover:-translate-x-2" aria-hidden="true" />
            </Link>
          </div>
        )}
      </section>
      <Cta href={service ? `/contact?service=${service.slug}` : "/contact"} title="تريد عملاً بهذا المستوى؟" />
    </>
  );
}
