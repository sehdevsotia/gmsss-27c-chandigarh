import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useSchoolInfo } from "@/hooks/useBackend";
import { Award, BookOpen, Eye, Target } from "lucide-react";
import { Layout } from "../components/Layout";
import { useI18n } from "../i18n/index";
import { useTranslation } from "../i18n/index";

function AboutSkeleton() {
  return (
    <div className="space-y-12">
      {["ab1", "ab2", "ab3"].map((k) => (
        <div key={k} className="space-y-4">
          <Skeleton className="h-7 w-48" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
        </div>
      ))}
    </div>
  );
}

export default function AboutPage() {
  const { data: school, isLoading } = useSchoolInfo();
  const { t } = useTranslation();
  const { lang } = useI18n();
  const cap = (lang.charAt(0).toUpperCase() + lang.slice(1)) as
    | "En"
    | "Hi"
    | "Pa";

  const achievements =
    (school?.[`achievements${cap}`] ?? school?.achievementsEn ?? "")
      ?.split("\n")
      .map((a) => a.trim())
      .filter(Boolean) ?? [];

  const DEFAULT_ACHIEVEMENTS = [
    "Consistently achieved 95%+ pass percentage in Class 10 and Class 12 CBSE Board Examinations",
    "National merit scholarship recipients every year from Classes 8 through 12",
    "State-level winners in Science Olympiad and Mathematics competitions",
    "Best Government School Award by Chandigarh Administration for academic excellence",
    "Outstanding performance in sports — winners at inter-school athletics championships",
    "School has produced engineers, doctors, administrators, and national-level athletes",
  ];

  return (
    <Layout>
      {/* Page Header */}
      <div
        className="py-10 border-b border-border"
        style={{ background: "oklch(var(--primary))" }}
      >
        <div className="container mx-auto px-4">
          <h1 className="font-display text-3xl font-bold text-white mb-1">
            {t("about.pageTitle")}
          </h1>
          <p className="text-sm" style={{ color: "oklch(var(--accent))" }}>
            {t("about.pageSubtitle")}
          </p>
        </div>
      </div>

      <div className="bg-background">
        {isLoading ? (
          <div className="container mx-auto px-4 py-12">
            <AboutSkeleton />
          </div>
        ) : (
          <>
            {/* School History */}
            <section className="py-12 bg-background">
              <div className="container mx-auto px-4">
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className="h-10 w-10 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: "oklch(var(--primary) / 0.1)" }}
                  >
                    <BookOpen
                      className="h-5 w-5"
                      style={{ color: "oklch(var(--primary))" }}
                    />
                  </div>
                  <h2
                    className="font-display text-2xl font-bold gold-underline"
                    style={{ color: "oklch(var(--primary))" }}
                  >
                    {t("about.schoolHistory")}
                  </h2>
                </div>
                <div className="max-w-4xl">
                  <p className="text-foreground leading-relaxed whitespace-pre-line">
                    {school?.aboutText || t("about.defaultHistory")}
                  </p>
                </div>
              </div>
            </section>

            {/* Vision & Mission */}
            <section
              className="py-12"
              style={{ background: "oklch(var(--muted) / 0.4)" }}
            >
              <div className="container mx-auto px-4">
                <div className="flex items-center gap-3 mb-8">
                  <div
                    className="h-10 w-10 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: "oklch(var(--primary) / 0.1)" }}
                  >
                    <Eye
                      className="h-5 w-5"
                      style={{ color: "oklch(var(--primary))" }}
                    />
                  </div>
                  <h2
                    className="font-display text-2xl font-bold gold-underline"
                    style={{ color: "oklch(var(--primary))" }}
                  >
                    {t("about.visionMission")}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
                  <Card
                    className="card-shadow border-t-4"
                    style={{ borderTopColor: "oklch(var(--primary))" }}
                  >
                    <CardHeader className="pb-3">
                      <CardTitle className="flex items-center gap-2 text-lg">
                        <Eye
                          className="h-5 w-5 shrink-0"
                          style={{ color: "oklch(var(--primary))" }}
                        />
                        <span
                          className="font-display"
                          style={{ color: "oklch(var(--primary))" }}
                        >
                          {t("about.ourVision")}
                        </span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground leading-relaxed text-sm">
                        {(school?.[`vision${cap}`] ?? school?.visionEn) ||
                          t("about.defaultVision")}
                      </p>
                    </CardContent>
                  </Card>

                  <Card
                    className="card-shadow border-t-4"
                    style={{ borderTopColor: "oklch(var(--accent))" }}
                  >
                    <CardHeader className="pb-3">
                      <CardTitle className="flex items-center gap-2 text-lg">
                        <Target
                          className="h-5 w-5 shrink-0"
                          style={{ color: "oklch(var(--accent))" }}
                        />
                        <span
                          className="font-display"
                          style={{ color: "oklch(var(--primary))" }}
                        >
                          {t("about.ourMission")}
                        </span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground leading-relaxed text-sm">
                        {(school?.[`mission${cap}`] ?? school?.missionEn) ||
                          t("about.defaultMission")}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </section>

            {/* Achievements */}
            <section className="py-12 bg-background">
              <div className="container mx-auto px-4">
                <div className="flex items-center gap-3 mb-8">
                  <div
                    className="h-10 w-10 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: "oklch(var(--accent) / 0.15)" }}
                  >
                    <Award
                      className="h-5 w-5"
                      style={{ color: "oklch(var(--accent))" }}
                    />
                  </div>
                  <h2
                    className="font-display text-2xl font-bold gold-underline"
                    style={{ color: "oklch(var(--primary))" }}
                  >
                    {t("about.achievements")}
                  </h2>
                </div>

                <ul className="max-w-3xl space-y-3">
                  {(achievements.length > 0
                    ? achievements
                    : DEFAULT_ACHIEVEMENTS
                  ).map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        className="mt-2 h-2 w-2 rounded-full shrink-0"
                        style={{ background: "oklch(var(--accent))" }}
                      />
                      <span className="text-foreground leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </>
        )}
      </div>
    </Layout>
  );
}
