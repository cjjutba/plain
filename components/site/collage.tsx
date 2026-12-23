
import { CircleCheckIcon } from "@/components/icons/circle-check";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const PEOPLE: [string, string, string, "ok" | "warn" | "default"][] = [
  ["AC", "Ana Costa", "Owner", "ok"],
  ["JR", "Jo Rivera", "Editor", "default"],
  ["SO", "Sam Okafor", "Invited", "warn"],
];

/*
 * A handful of components laid out together, to compare the two modes. It is
 * rendered once per mode in <Split>, so it has no ids and no state.
 */
export function Collage() {
  return (
    <div className="grid gap-4 p-5 pt-14 sm:p-8 sm:pt-16 md:grid-cols-2 lg:grid-cols-[1.15fr_1fr_1fr]">
      <Card>
        <CardHeader>
          <CardTitle>Invite people</CardTitle>
          <CardDescription>They get an email with a link to join.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-1.5">
            <Label>Email</Label>
            <Input defaultValue="sam@acme.co" />
          </div>
          <div className="grid gap-1.5">
            <Label>Role</Label>
            <Tabs defaultValue="editor">
              <TabsList variant="segmented">
                <TabsTrigger value="viewer">Viewer</TabsTrigger>
                <TabsTrigger value="editor">Editor</TabsTrigger>
                <TabsTrigger value="admin">Admin</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
          <div className="flex items-center gap-2.5">
            <Checkbox defaultChecked />
            <Label>Send a welcome email</Label>
          </div>
        </CardContent>
        <CardFooter className="mt-auto">
          <Button variant="ghost">Cancel</Button>
          <Button>Send invite</Button>
        </CardFooter>
      </Card>

      <div className="grid content-start gap-4">
        <Card className="gap-1">
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
          </CardHeader>
          <CardContent>
            {[
              ["Email digest", "Every Monday at 9:00", true],
              ["Mentions", "When someone tags you", true],
              ["Product news", "About once a month", false],
            ].map(([label, hint, on]) => (
              <div key={label as string} className="flex items-center justify-between gap-4 border-b border-line py-3 last:border-b-0 last:pb-0">
                <div>
                  <Label>{label}</Label>
                  <p className="mt-1 text-[12.5px] text-ink-2">{hint}</p>
                </div>
                <Switch defaultChecked={on as boolean} />
              </div>
            ))}
          </CardContent>
        </Card>
        <Alert variant="ok">
          <CircleCheckIcon />
          <AlertTitle>Domain verified</AlertTitle>
          <AlertDescription>Mail now sends from acme.co.</AlertDescription>
        </Alert>
      </div>

      <div className="hidden content-start gap-4 lg:grid">
        <Card className="gap-4">
          <CardHeader>
            <CardTitle>Members</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3.5">
            {PEOPLE.map(([initials, name, role, tone]) => (
              <div key={name} className="flex items-center gap-3">
                <Avatar>
                  <AvatarFallback>{initials}</AvatarFallback>
                </Avatar>
                <span className="min-w-0 flex-1 truncate">{name}</span>
                <Badge variant={tone}>{role}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card className="gap-3">
          <p className="text-ink-2">Paid invoices</p>
          <p className="text-[30px] leading-none font-semibold tracking-[-0.03em] tabular-nums">1,284</p>
          <div className="flex items-center gap-2">
            <Badge variant="ok">+12%</Badge>
            <span className="text-[12.5px] text-ink-2">since last month</span>
          </div>
        </Card>
      </div>
    </div>
  );
}
