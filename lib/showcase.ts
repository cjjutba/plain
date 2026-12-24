import type { AppWindowIcon } from "@/components/icons/app-window";
import { GitPullRequestIcon } from "@/components/icons/git-pull-request";
import { ImageIcon } from "@/components/icons/image";
import { KeyIcon } from "@/components/icons/key";
import { MessageIcon } from "@/components/icons/message";
import type { ProFlow, ProProduct } from "@/lib/pro";

/*
 * What the products page needs to know about a product. To add one:
 *
 * 1. Finish it in Plain Pro, and add it to lib/products.ts there.
 * 2. Here, run pnpm pro:sync and pnpm pro:pictures. They write its names and pictures.
 * 3. Add its line below.
 *
 * Only a finished product is added. Its card and its page need nothing else.
 */
type Show = {
  /** One of Plain's icons. It stands on a tile, the way an app has one. */
  icon: typeof AppWindowIcon;
  /** What it does, in at most eight words. */
  line: string;
  /** The flow whose picture is on its card. Pick one that is easy to read when it is small. */
  cover: ProFlow["id"];
};

export const SHOWCASE: Record<ProProduct["slug"], Show> = {
  "ai-assistant-app": { icon: MessageIcon, line: "Chat, projects, pictures, plans and settings.", cover: "pictures" },
  "user-accounts-app": { icon: KeyIcon, line: "Sign in and user accounts for your app.", cover: "overview" },
  "inspiration-gallery": { icon: ImageIcon, line: "Save, collect and find pictures, alone or together.", cover: "look-around" },
  "code-review-app": { icon: GitPullRequestIcon, line: "Finds problems in code changes and suggests fixes.", cover: "overview" },
};
