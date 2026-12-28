import { Badge, Button, Card, CardDescription, CardHeader, CardTitle, toast } from "@kineticui/ui";
import { ArrowRightIcon, SparkleIcon } from "@kineticui/icons";
import { NumberTicker, SpotlightCard } from "@kineticui/motion";

export function App() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center gap-10 px-6 py-24">
      <div className="flex flex-col gap-5">
        <Badge variant="soft" className="w-fit">
          <SparkleIcon size={12} /> Kinetic UI
        </Badge>
        <h1 className="font-display text-5xl font-semibold tracking-tight">{{title}}</h1>
        <p className="text-lg text-muted">Edit src/App.tsx to start. Browse components at kinetic-ui.chaitanya-nk.com.</p>
        <div className="flex flex-wrap gap-3">
          <Button onClick={() => toast.success("It works", { description: "Toasts, themes and motion are ready." })}>
            Try a toast <ArrowRightIcon size={16} />
          </Button>
          <Button variant="outline" asChild>
            <a href="https://kinetic-ui.chaitanya-nk.com/components">Browse components</a>
          </Button>
        </div>
      </div>
      <SpotlightCard className="rounded-2xl">
        <Card>
          <CardHeader>
            <CardTitle>
              <NumberTicker value={246} /> components
            </CardTitle>
            <CardDescription>Plus 78 blocks, 7 templates and 2,000+ icons.</CardDescription>
          </CardHeader>
        </Card>
      </SpotlightCard>
    </main>
  );
}
