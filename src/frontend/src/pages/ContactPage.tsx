import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useSchoolInfo } from "@/hooks/useBackend";
import { Mail, MapPin, Phone } from "lucide-react";
import { Layout } from "../components/Layout";
import { useTranslation } from "../i18n/index";

function ContactSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-4">
        {["c1", "c2", "c3"].map((k) => (
          <Card key={k} className="card-shadow">
            <CardContent className="p-5 flex items-start gap-4">
              <Skeleton className="h-10 w-10 rounded-lg shrink-0" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-5 w-48" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <Skeleton className="h-80 rounded-lg" />
    </div>
  );
}

interface ContactCardProps {
  icon: React.ElementType;
  label: string;
  value: string;
  href?: string;
}

function ContactCard({ icon: Icon, label, value, href }: ContactCardProps) {
  return (
    <Card
      className="card-shadow border border-border hover:shadow-md transition-smooth"
      data-ocid="contact-info-card"
    >
      <CardContent className="p-5 flex items-start gap-4">
        <div
          className="h-10 w-10 rounded-lg flex items-center justify-center shrink-0"
          style={{ background: "oklch(var(--primary) / 0.1)" }}
        >
          <Icon
            className="h-5 w-5"
            style={{ color: "oklch(var(--primary))" }}
          />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-0.5">
            {label}
          </p>
          {href ? (
            <a
              href={href}
              className="text-sm font-medium break-words transition-colors duration-200 hover:underline"
              style={{ color: "oklch(var(--primary))" }}
            >
              {value}
            </a>
          ) : (
            <p className="text-sm font-medium text-foreground leading-relaxed break-words">
              {value}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export default function ContactPage() {
  const { data: school, isLoading } = useSchoolInfo();
  const { t } = useTranslation();

  const address = school?.address || "Sector 27C, Chandigarh – 160027";
  const phone = school?.phone || "0172-2655320";
  const email = school?.email || "gmsss27c@gmail.com";

  return (
    <Layout>
      {/* Page Header */}
      <div
        className="py-10 border-b border-border"
        style={{ background: "oklch(var(--primary))" }}
      >
        <div className="container mx-auto px-4">
          <h1 className="font-display text-3xl font-bold text-white mb-1">
            {t("contact.pageTitle")}
          </h1>
          <p className="text-sm" style={{ color: "oklch(var(--accent))" }}>
            {t("contact.pageSubtitle")}
          </p>
        </div>
      </div>

      <div className="bg-background">
        <div className="container mx-auto px-4 py-10">
          {isLoading ? (
            <ContactSkeleton />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              {/* Left: Contact Info */}
              <div className="space-y-4">
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-1">
                    <div
                      className="w-1 h-6 rounded"
                      style={{ background: "oklch(var(--accent))" }}
                    />
                    <h2
                      className="font-display text-xl font-bold"
                      style={{ color: "oklch(var(--primary))" }}
                    >
                      {t("contact.getInTouch")}
                    </h2>
                  </div>
                  <p className="text-sm text-muted-foreground ml-3 mt-1">
                    {t("contact.getInTouchDesc")}
                  </p>
                </div>

                <ContactCard
                  icon={MapPin}
                  label={t("contact.address")}
                  value={address}
                />
                <ContactCard
                  icon={Phone}
                  label={t("contact.phone")}
                  value={phone}
                  href={`tel:${phone}`}
                />
                <ContactCard
                  icon={Mail}
                  label={t("contact.email")}
                  value={email}
                  href={`mailto:${email}`}
                />

                {/* Office Hours */}
                <Card
                  className="card-shadow border"
                  style={{
                    borderColor: "oklch(var(--accent) / 0.3)",
                    background: "oklch(var(--accent) / 0.05)",
                  }}
                >
                  <CardContent className="p-5">
                    <h3
                      className="font-display font-semibold text-sm uppercase tracking-wider mb-3"
                      style={{ color: "oklch(var(--primary))" }}
                    >
                      {t("contact.officeHours")}
                    </h3>
                    <div className="space-y-1.5 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          {t("contact.monFri")}
                        </span>
                        <span className="font-medium text-foreground">
                          8:00 AM – 2:30 PM
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          {t("contact.saturday")}
                        </span>
                        <span className="font-medium text-foreground">
                          8:00 AM – 12:30 PM
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          {t("contact.sundayHolidays")}
                        </span>
                        <span className="font-medium text-foreground">
                          {t("contact.closed")}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Right: Map */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-6">
                  <div
                    className="w-1 h-6 rounded"
                    style={{ background: "oklch(var(--accent))" }}
                  />
                  <h2
                    className="font-display text-xl font-bold"
                    style={{ color: "oklch(var(--primary))" }}
                  >
                    {t("contact.ourLocation")}
                  </h2>
                </div>

                <div
                  className="rounded-lg overflow-hidden border border-border card-shadow"
                  style={{ height: "360px" }}
                  data-ocid="map-placeholder"
                >
                  <iframe
                    title="School Location Map"
                    src="https://maps.google.com/maps?q=Government+Model+Senior+Secondary+School+Sector+27C+Chandigarh&output=embed&z=15"
                    className="w-full h-full"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>

                <div
                  className="rounded-lg p-4 border"
                  style={{
                    background: "oklch(var(--primary) / 0.04)",
                    borderColor: "oklch(var(--primary) / 0.15)",
                  }}
                >
                  <p
                    className="font-display font-bold text-base mb-0.5"
                    style={{ color: "oklch(var(--primary))" }}
                  >
                    {school?.name ||
                      "Govt. Model Sr. Sec. School, Sector 27C, Chandigarh"}
                  </p>
                  <p className="text-sm text-muted-foreground">{address}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
