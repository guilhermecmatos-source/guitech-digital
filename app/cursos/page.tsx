import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { CourseCard } from "@/components/course-card";
import { digitalCourses } from "@/lib/commercial-catalog";

export const metadata: Metadata = {
  title: "Cursos e materiais",
  description: "Cursos digitais de fé, conhecimento bíblico, informática e tecnologia.",
  alternates: {
    canonical: "/cursos",
  },
};

export default function CoursesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Cursos e materiais</p>
          <h1>
            Conhecimento para seguir <span>mais longe.</span>
          </h1>
          <p className="page-hero-copy">
            Cursos de fé e tecnologia para explorar novos conhecimentos. Confira os detalhes na
            página de cada curso.
          </p>
        </div>
      </section>
      <section className="section section-muted">
        <div className="container">
          <SectionHeading
            eyebrow="Cursos digitais"
            title="Aprenda no seu ritmo."
            description="Acesse as páginas oficiais para consultar informações, condições e disponibilidade."
          />
          <div className="course-grid">
            {digitalCourses.map((course) => (
              <CourseCard course={course} key={course.id} />
            ))}
          </div>
          <p className="affiliate-disclosure">
            Alguns links desta página são links de afiliado. Se você acessar e adquirir um curso
            por eles, a GuiTech Digital poderá receber uma comissão, sem custo adicional informado
            para você.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="cta-panel">
            <div>
              <p className="eyebrow">Fale com a gente</p>
              <h2>Tem uma necessidade de aprendizado específica?</h2>
              <p>Precisa de ajuda com informática? Conheça também os serviços da GuiTech Digital.</p>
            </div>
            <Link className="button button-primary" href="/orcamento">
              Solicitar orçamento <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
