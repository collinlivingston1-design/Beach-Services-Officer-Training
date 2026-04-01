import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle2, Shield, Radio, Car, Camera, Scale, LifeBuoy, CalendarDays, Mail, MapPin, ClipboardList, Waves, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";

const responsibilities = [
  "Enforce town ordinances on the street and beach, including dog, alcohol, and parking violations.",
  "Appear in municipal court when needed, generally during the first two Tuesdays of each month.",
  "Assist police, fire, rescue, and EMS with incidents such as crowd control, traffic direction, searches, and emergency scenes.",
  "Respond to animal control calls unless disease-related conditions require escalation.",
  "Request police or fire/rescue support when a situation exceeds BSO scope.",
  "Maintain issued equipment including radios, uniforms, vehicles, and body-worn cameras.",
];

const quickStandards = [
  {
    title: "Scheduling",
    icon: CalendarDays,
    points: [
      "Submit time-off and vacation requests to the BSO Coordinator at least two weeks before the start of the month requested.",
      "For short-notice time off, contact the shift supervisor directly.",
      "Holidays are all-hands-on-deck operations.",
    ],
  },
  {
    title: "Email",
    icon: Mail,
    points: [
      "Use issued Outlook email as your primary professional communication channel.",
      "Monitor messages from inside and outside the department regularly.",
      "Treat email as an operational tool, not an optional inbox.",
    ],
  },
  {
    title: "Uniform",
    icon: Shield,
    points: [
      "Department provides khaki shirt, navy shorts, navy pants, and belt.",
      "Officer supplies undershirts, socks, and black shoes.",
      "Uniforms should be clean, professional, and not wrinkled.",
    ],
  },
];

const equipment = [
  {
    title: "Radios",
    icon: Radio,
    details: [
      "A radio is required for every BSO during duty.",
      "Radios are not assigned individually and are picked up from the squad room.",
      "Stay radio-aware at all times, especially during missing person and rescue calls.",
    ],
  },
  {
    title: "Vehicles",
    icon: Car,
    details: [
      "Fleet includes marked Kubotas and unmarked rental Polaris vehicles.",
      "Wear safety restraints while operating vehicles, except when authorized on the beach.",
      "Refuel at half tank or below using department-issued gas cards. Beach carts are diesel only.",
      "Clean vehicles after use and report any mechanical problems immediately.",
      "Residential speeds do not exceed 25 mph; beach operation is generally 8–10 mph unless emergency conditions require otherwise.",
      "Use 4-wheel drive and low gear before entering the beach.",
    ],
  },
  {
    title: "Body Cameras",
    icon: Camera,
    details: [
      "Body-worn cameras are to be worn throughout the shift.",
      "Activate before citizen interactions involving violations or advice.",
      "The main front button is used to start recording; the device also buffers 30 seconds before activation.",
      "Dock the assigned camera after shift and verify upload to Axon Evidence.",
      "Recorded evidence must be classified properly for court use.",
    ],
  },
];

const enforcement = [
  {
    title: "Beach Ordinances",
    icon: Scale,
    items: [
      "Common violations include alcohol, dog-related offenses, and restricted swimming area violations.",
      "Typical cited fine ranges for common beach violations are listed as $260–$1040.",
      "Officers should know the ordinance source material and cite accurately.",
    ],
  },
  {
    title: "Official Summons",
    icon: ClipboardList,
    items: [
      "Use the official summons citation book for appropriate ordinance violations.",
      "Complete details thoroughly and legibly.",
      "Enter official summons tickets into LawTrak at the end of shift.",
    ],
  },
  {
    title: "Parking Citations",
    icon: MapPin,
    items: [
      "Common violations include blocking access paths, hydrants, driveways, yellow curbs, handicap spaces, and tire-on-pavement violations.",
      "Many standard parking fines are $50, with some higher penalties such as hydrant and handicap-related violations.",
      "Parking citations are entered through the T2 system.",
    ],
  },
];

const emergencyScenarios = [
  {
    title: "Missing Person Response",
    description:
      "Gather the right information quickly and transmit it clearly to dispatch.",
    checklist: [
      "Name",
      "Age",
      "Race",
      "Gender",
      "Last known location",
      "Stature",
      "Clothing description",
      "Relevant medical issues or ailments",
      "Notify dispatch once located and reunited",
    ],
  },
  {
    title: "Water Rescue Support",
    description:
      "Time matters. Notify dispatch immediately and support fire/rescue or police direction on scene.",
    checklist: [
      "Call it in fast",
      "Get exact location",
      "Support responding personnel",
      "Manage bystanders if directed",
      "Do not freelance beyond assignment",
    ],
  },
  {
    title: "General Incident Support",
    description:
      "BSOs may be used for crowd control, traffic direction, search support, and scene organization.",
    checklist: [
      "Listen for assignments",
      "Use radio discipline",
      "Document key information",
      "Stay visible and professional",
      "Request backup when needed",
    ],
  },
];

export default function BeachServicesTrainingWebsite() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <section className="relative overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),_transparent_35%),linear-gradient(180deg,#020617_0%,#0f172a_55%,#111827_100%)]">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute -left-24 top-20 h-64 w-64 rounded-full bg-cyan-400 blur-3xl" />
          <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-sky-500 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-8 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <Badge className="rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-1 text-cyan-200">
                  Sullivan’s Island
                </Badge>
                <Badge variant="secondary" className="rounded-full bg-white/10 text-slate-100">
                  Beach Services Officer Training
                </Badge>
              </div>
              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="max-w-4xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl"
              >
                Beach Services Officer Onboarding and Field Readiness
              </motion.h1>
              <p className="mt-6 max-w-3xl text-base leading-7 text-slate-300 sm:text-lg">
                A training site for Beach Services Officers serving Sullivan’s Island, focused on
                professionalism, enforcement, equipment readiness, court preparation, and emergency support.
              </p>
            </div>

            <div className="grid gap-3 rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur md:min-w-[320px]">
              <div className="flex items-center gap-3 rounded-2xl bg-white/5 p-3">
                <Shield className="h-5 w-5" />
                <span className="text-sm text-slate-200">Professionalism • Respect • Integrity</span>
              </div>
              <div className="flex items-center gap-3 rounded-2xl bg-white/5 p-3">
                <Waves className="h-5 w-5" />
                <span className="text-sm text-slate-200">Beach patrol, public safety, and visitor service</span>
              </div>
              <div className="flex items-center gap-3 rounded-2xl bg-white/5 p-3">
                <LifeBuoy className="h-5 w-5" />
                <span className="text-sm text-slate-200">Emergency support and coordinated response</span>
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              ["14", "Core training lessons"],
              ["3", "Primary enforcement areas"],
              ["2", "Ticket systems to use"],
              ["24/7", "Professional readiness mindset"],
            ].map(([value, label]) => (
              <Card key={label} className="rounded-3xl border-white/10 bg-white/5 text-white shadow-2xl shadow-black/20">
                <CardContent className="p-6">
                  <p className="text-3xl font-semibold">{value}</p>
                  <p className="mt-2 text-sm text-slate-300">{label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.1fr,0.9fr]">
          <Card className="rounded-3xl border-white/10 bg-slate-900/70 text-white">
            <CardHeader>
              <CardTitle className="text-2xl">Mission and Operating Mindset</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5 text-slate-300">
              <p>
                Sullivan’s Island Beach Services Officers support a policing mission centered on professional,
                transparent, and ethical service while helping keep the island safe for residents, businesses, and visitors.
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  "Professionalism",
                  "Respect",
                  "Integrity",
                  "Dedication",
                  "Excellence",
                ].map((value) => (
                  <div key={value} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4" />
                      <span className="font-medium text-slate-100">{value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Alert className="rounded-3xl border-amber-400/30 bg-amber-400/10 text-amber-50">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle className="text-base">Key operational reminder</AlertTitle>
            <AlertDescription className="mt-2 text-amber-100/90">
              Holidays are all-hands-on-deck, body cameras should be used for official citizen interactions,
              and vehicle, radio, and citation procedures must be completed consistently at the end of each shift.
            </AlertDescription>
          </Alert>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight">Core Responsibilities</h2>
          <p className="mt-3 text-slate-400">
            What Beach Services Officers are expected to do in the field and in support of the department.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {responsibilities.map((item, index) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.04 }}
            >
              <Card className="h-full rounded-3xl border-white/10 bg-slate-900 text-white">
                <CardContent className="flex h-full gap-4 p-6">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-200">
                    <span className="text-sm font-semibold">{index + 1}</span>
                  </div>
                  <p className="leading-7 text-slate-300">{item}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-slate-900/60">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="mb-8 max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight">Daily Standards</h2>
            <p className="mt-3 text-slate-400">
              Baseline expectations for scheduling, communication, and presentation.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {quickStandards.map((section) => {
              const Icon = section.icon;
              return (
                <Card key={section.title} className="rounded-3xl border-white/10 bg-slate-950/70 text-white">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-xl">
                      <div className="rounded-2xl bg-white/5 p-2">
                        <Icon className="h-5 w-5" />
                      </div>
                      {section.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 text-sm leading-6 text-slate-300">
                      {section.points.map((point) => (
                        <li key={point} className="flex gap-3">
                          <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-cyan-300" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight">Equipment and Readiness</h2>
          <p className="mt-3 text-slate-400">
            Review essential field tools and the standards tied to their use.
          </p>
        </div>

        <Tabs defaultValue="Radios" className="w-full">
          <TabsList className="mb-6 flex h-auto flex-wrap gap-2 rounded-2xl bg-slate-900 p-2">
            {equipment.map((item) => (
              <TabsTrigger key={item.title} value={item.title} className="rounded-xl">
                {item.title}
              </TabsTrigger>
            ))}
          </TabsList>

          {equipment.map((item) => {
            const Icon = item.icon;
            return (
              <TabsContent key={item.title} value={item.title}>
                <Card className="rounded-3xl border-white/10 bg-slate-900 text-white">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-2xl">
                      <div className="rounded-2xl bg-cyan-400/10 p-2 text-cyan-200">
                        <Icon className="h-5 w-5" />
                      </div>
                      {item.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-2">
                      {item.details.map((detail) => (
                        <div key={detail} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-6 text-slate-300">
                          {detail}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            );
          })}
        </Tabs>
      </section>

      <section className="border-y border-white/10 bg-[linear-gradient(180deg,rgba(15,23,42,1)_0%,rgba(12,18,32,1)_100%)]">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="mb-8 max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight">Enforcement and Documentation</h2>
            <p className="mt-3 text-slate-400">
              Enforcement is only as strong as accuracy, consistency, and documentation.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {enforcement.map((section) => {
              const Icon = section.icon;
              return (
                <Card key={section.title} className="rounded-3xl border-white/10 bg-slate-900 text-white">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-xl">
                      <div className="rounded-2xl bg-white/5 p-2">
                        <Icon className="h-5 w-5" />
                      </div>
                      {section.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 text-sm leading-6 text-slate-300">
                      {section.items.map((item) => (
                        <li key={item} className="flex gap-3">
                          <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-cyan-300" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              ["LawTrak", "Enter official summons tickets at the end of shift."],
              ["T2", "Enter parking citations using the department’s electronic systems."],
              ["Court", "Maintain notes and be prepared to testify clearly and professionally."],
            ].map(([title, text]) => (
              <div key={title} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="text-lg font-medium">{title}</p>
                <p className="mt-2 text-sm leading-6 text-slate-300">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight">Emergency Support Playbooks</h2>
          <p className="mt-3 text-slate-400">
            Quick-reference guides for likely support scenarios.
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {emergencyScenarios.map((scenario, index) => (
            <AccordionItem
              key={scenario.title}
              value={`item-${index}`}
              className="rounded-3xl border border-white/10 bg-slate-900 px-6 text-white"
            >
              <AccordionTrigger className="text-left text-lg hover:no-underline">
                {scenario.title}
              </AccordionTrigger>
              <AccordionContent>
                <p className="mb-4 text-sm leading-6 text-slate-300">{scenario.description}</p>
                <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                  {scenario.checklist.map((item) => (
                    <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200">
                      {item}
                    </div>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-8">
        <Card className="rounded-[2rem] border-cyan-400/20 bg-cyan-400/10 text-white">
          <CardContent className="flex flex-col gap-6 p-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-semibold">Field checklist before each shift</h2>
              <p className="mt-3 text-sm leading-6 text-slate-200">
                Check your uniform, retrieve your radio, verify your assigned body camera, inspect your vehicle,
                carry your notepad, and be prepared to enforce ordinances professionally and document accurately.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button className="rounded-2xl bg-white text-slate-950 hover:bg-slate-200">Start Shift Ready</Button>
              <Button variant="outline" className="rounded-2xl border-white/30 bg-transparent text-white hover:bg-white/10">
                Review Procedures
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
