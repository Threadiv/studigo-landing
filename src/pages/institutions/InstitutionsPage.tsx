import React from "react";
import { Link, useHistory, useLocation } from "react-router-dom";
import {
  ArrowRight,
  Baby,
  Building2,
  CheckCircle2,
  MoonStar,
  School,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { InstitutionId, InstitutionItem } from "../../shared/types/content";
import {
  Button,
  SectionHeader,
  Separator,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../../shared/ui";

const INST_ICONS: Record<
  InstitutionId,
  React.ComponentType<{ className?: string }>
> = {
  school: School,
  college: Building2,
  kindergarten: Baby,
  madrasa: MoonStar,
};

const VALID_IDS: InstitutionId[] = [
  "school",
  "college",
  "kindergarten",
  "madrasa",
];

const PILOT_TYPE_MAP: Record<InstitutionId, string> = {
  school: "School",
  college: "College",
  kindergarten: "Kindergarten",
  madrasa: "Madrasa",
};

const InstitutionsPage: React.FC = () => {
  const { t } = useTranslation("home");
  const location = useLocation();
  const history = useHistory();

  const items = t("institutions.items", {
    returnObjects: true,
  }) as InstitutionItem[];

  const params = new URLSearchParams(location.search);
  const rawType = params.get("type") as InstitutionId | null;
  const selectedId: InstitutionId =
    rawType && VALID_IDS.includes(rawType) ? rawType : "school";

  const handleSelect = (id: string) => {
    history.replace(`/institutions?type=${id}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 flex flex-col gap-10">
      <SectionHeader as="h1" title={t("institutions.title")} />

      <Tabs
        value={selectedId}
        onValueChange={handleSelect}
        className="flex flex-col gap-8"
      >
        <TabsList className="h-auto w-fit flex-wrap bg-transparent p-0 gap-1.5 sm:gap-2">
          {items.map((inst) => {
            const Icon = INST_ICONS[inst.id];
            return (
              <TabsTrigger
                key={inst.id}
                value={inst.id}
                className="gap-2 px-4 py-2 text-sm font-semibold rounded-full bg-transparent shadow-none text-muted-foreground hover:text-foreground hover:bg-white/45 data-[state=active]:bg-white/75 data-[state=active]:backdrop-blur-md data-[state=active]:text-brand data-[state=active]:shadow-none transition-colors"
              >
                <Icon className="size-4" aria-hidden="true" />
                {inst.name}
              </TabsTrigger>
            );
          })}
        </TabsList>

        <Separator />

        {items.map((inst) => (
          <TabsContent key={inst.id} value={inst.id} className="mt-0">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-6 flex flex-col gap-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {inst.role}
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                  {inst.name}
                </h2>
                <p className="text-sm font-semibold text-brand">{inst.tagline}</p>
                <p className="text-muted-foreground leading-relaxed">
                  {inst.desc}
                </p>
                <div className="pt-2">
                  <Button asChild size="lg">
                    <Link to={`/pilot?type=${PILOT_TYPE_MAP[inst.id]}`}>
                      {t("institutions.cta")}
                      <ArrowRight data-icon="inline-end" aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              </div>

              <ul className="lg:col-span-6 flex flex-col divide-y divide-border/70">
                {inst.points.map((pt) => (
                  <li key={pt} className="py-3.5 flex items-start gap-3">
                    <CheckCircle2
                      className="size-4 text-teacher shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-medium text-foreground">
                      {pt}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};

export default InstitutionsPage;
