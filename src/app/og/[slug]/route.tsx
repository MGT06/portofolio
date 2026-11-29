import { ImageResponse } from "next/og";
import { profile, projects } from "@/data";
import { slugify } from "@/lib/slug";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: slugify(p.title) }));
}

// Gambar pratinjau per proyek, dipakai saat halaman proyek dibagikan
// (LinkedIn, WhatsApp, dll). Warna sama dengan situs.
export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => slugify(p.title) === slug);
  const title = project?.title ?? profile.name;
  const meta = project ? `${project.role} · ${project.period}` : profile.role;
  const stack = project ? project.stack.slice(0, 6) : [];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(180deg, #e7eaa8 0%, #f6faf7 100%)",
          color: "#1f3a2e",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 30, fontWeight: 600, color: "#3d6b3f" }}>
            {meta}
          </div>
          <div
            style={{ display: "flex", fontSize: 80, fontWeight: 700, marginTop: 20, lineHeight: 1.08 }}
          >
            {title}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", marginTop: 36 }}>
            {stack.map((t) => (
              <div
                key={t}
                style={{
                  display: "flex",
                  padding: "8px 22px",
                  marginRight: 14,
                  marginBottom: 14,
                  borderRadius: 999,
                  background: "#e7eaa8",
                  fontSize: 26,
                  fontWeight: 600,
                }}
              >
                {t}
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 34, fontWeight: 700 }}>
          {`${profile.name}.`}
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
