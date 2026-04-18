import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2, GraduationCap, Users } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Layout } from "../components/Layout";
import { useRegisterAlumni } from "../hooks/useBackend";
import { useTranslation } from "../i18n/index";

interface FormData {
  name: string;
  mobile: string;
  yearOfStudy: string;
  presentAddress: string;
  email: string;
}

const EMPTY_FORM: FormData = {
  name: "",
  mobile: "",
  yearOfStudy: "",
  presentAddress: "",
  email: "",
};

export default function AlumniRegisterPage() {
  const { t } = useTranslation();
  const registerAlumni = useRegisterAlumni();
  const [form, setForm] = useState<FormData>(EMPTY_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<FormData>>({});

  function validate(): boolean {
    const errs: Partial<FormData> = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.mobile.trim()) errs.mobile = "Mobile number is required";
    else if (!/^[6-9]\d{9}$/.test(form.mobile.trim()))
      errs.mobile = "Enter a valid 10-digit mobile number";
    if (!form.yearOfStudy.trim())
      errs.yearOfStudy = "Year of study is required";
    if (!form.presentAddress.trim())
      errs.presentAddress = "Address is required";
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Enter a valid email address";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    registerAlumni.mutate(
      {
        name: form.name.trim(),
        mobile: form.mobile.trim(),
        yearOfStudy: form.yearOfStudy.trim(),
        presentAddress: form.presentAddress.trim(),
        email: form.email.trim(),
      },
      {
        onSuccess: () => {
          setSubmitted(true);
          setForm(EMPTY_FORM);
          toast.success("Registration successful!");
        },
        onError: () => {
          toast.error("Registration failed. Please try again.");
        },
      },
    );
  }

  return (
    <Layout>
      <div className="bg-primary text-primary-foreground py-10">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-2">
            <GraduationCap className="w-8 h-8 text-accent" />
            <h1 className="font-display text-3xl font-bold">
              {t("home.quickLinkLabels.alumni") || "Alumni Register"}
            </h1>
          </div>
          <p className="text-primary-foreground/75 text-lg">
            Alumni Register — GMSSS Sector 27C, Chandigarh
          </p>
        </div>
      </div>

      <div className="bg-background py-12">
        <div className="container mx-auto px-4 max-w-2xl">
          {submitted ? (
            <Card className="text-center py-12">
              <CardContent>
                <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h2 className="font-display text-2xl font-bold text-foreground mb-3">
                  Registration Successful!
                </h2>
                <p className="text-muted-foreground mb-6">
                  Thank you for registering as an alumnus of GMSSS Sector 27C,
                  Chandigarh. Your details have been recorded. We'll be in touch
                  soon!
                </p>
                <Button
                  onClick={() => setSubmitted(false)}
                  data-ocid="alumni.register_again_button"
                >
                  Register Another
                </Button>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary" />
                  Alumni Registration Form
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Are you an alumnus of Govt. Model Sr. Sec. School, Sector 27C,
                  Chandigarh? Register to stay connected with your alma mater.
                </p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  {/* Full Name */}
                  <div className="space-y-1.5">
                    <Label htmlFor="alumni-name">
                      Full Name <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="alumni-name"
                      placeholder="Enter your full name"
                      value={form.name}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, name: e.target.value }))
                      }
                      data-ocid="alumni.name.input"
                    />
                    {errors.name && (
                      <p
                        className="text-xs text-destructive"
                        data-ocid="alumni.name.field_error"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Mobile */}
                  <div className="space-y-1.5">
                    <Label htmlFor="alumni-mobile">
                      Mobile Number <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="alumni-mobile"
                      type="tel"
                      placeholder="10-digit mobile number"
                      value={form.mobile}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, mobile: e.target.value }))
                      }
                      data-ocid="alumni.mobile.input"
                    />
                    {errors.mobile && (
                      <p
                        className="text-xs text-destructive"
                        data-ocid="alumni.mobile.field_error"
                      >
                        {errors.mobile}
                      </p>
                    )}
                  </div>

                  {/* Year of Study */}
                  <div className="space-y-1.5">
                    <Label htmlFor="alumni-year">
                      Year of Study (Passed Out){" "}
                      <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="alumni-year"
                      placeholder="e.g. 2005 or 2000–2005"
                      value={form.yearOfStudy}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, yearOfStudy: e.target.value }))
                      }
                      data-ocid="alumni.year.input"
                    />
                    {errors.yearOfStudy && (
                      <p
                        className="text-xs text-destructive"
                        data-ocid="alumni.year.field_error"
                      >
                        {errors.yearOfStudy}
                      </p>
                    )}
                  </div>

                  {/* Present Address */}
                  <div className="space-y-1.5">
                    <Label htmlFor="alumni-address">
                      Present Address{" "}
                      <span className="text-destructive">*</span>
                    </Label>
                    <Textarea
                      id="alumni-address"
                      placeholder="Your current residential address"
                      rows={3}
                      value={form.presentAddress}
                      onChange={(e) =>
                        setForm((f) => ({
                          ...f,
                          presentAddress: e.target.value,
                        }))
                      }
                      data-ocid="alumni.address.textarea"
                    />
                    {errors.presentAddress && (
                      <p
                        className="text-xs text-destructive"
                        data-ocid="alumni.address.field_error"
                      >
                        {errors.presentAddress}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <Label htmlFor="alumni-email">
                      Email ID{" "}
                      <span className="text-muted-foreground text-xs">
                        (optional)
                      </span>
                    </Label>
                    <Input
                      id="alumni-email"
                      type="email"
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, email: e.target.value }))
                      }
                      data-ocid="alumni.email.input"
                    />
                    {errors.email && (
                      <p
                        className="text-xs text-destructive"
                        data-ocid="alumni.email.field_error"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    className="w-full"
                    disabled={registerAlumni.isPending}
                    data-ocid="alumni.submit_button"
                  >
                    {registerAlumni.isPending
                      ? "Submitting…"
                      : t("common.submit")}
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </Layout>
  );
}
