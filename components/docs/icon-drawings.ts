/* Each icon's drawing by name, for the library page. A new icon gets a line here and in lib/icons.ts. */
import type { ComponentType } from "react";

import { AlignCenterIcon } from "@/components/icons/align-center";
import { AlignLeftIcon } from "@/components/icons/align-left";
import { AlignRightIcon } from "@/components/icons/align-right";
import { AppWindowIcon } from "@/components/icons/app-window";
import { ArchiveIcon } from "@/components/icons/archive";
import { ArrowDownIcon } from "@/components/icons/arrow-down";
import { ArrowDownRightIcon } from "@/components/icons/arrow-down-right";
import { ArrowLeftIcon } from "@/components/icons/arrow-left";
import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { ArrowUpIcon } from "@/components/icons/arrow-up";
import { ArrowUpDownIcon } from "@/components/icons/arrow-up-down";
import { ArrowUpRightIcon } from "@/components/icons/arrow-up-right";
import { AtSignIcon } from "@/components/icons/at-sign";
import { BarChartIcon } from "@/components/icons/bar-chart";
import { BellIcon } from "@/components/icons/bell";
import { BellRingIcon } from "@/components/icons/bell-ring";
import { BlocksIcon } from "@/components/icons/blocks";
import { BoldIcon } from "@/components/icons/bold";
import { BookOpenIcon } from "@/components/icons/book-open";
import { BookmarkIcon } from "@/components/icons/bookmark";
import { BotIcon } from "@/components/icons/bot";
import { BoxIcon } from "@/components/icons/box";
import { BracesIcon } from "@/components/icons/braces";
import { BugIcon } from "@/components/icons/bug";
import { CalendarIcon } from "@/components/icons/calendar";
import { CheckIcon } from "@/components/icons/check";
import { CheckCheckIcon } from "@/components/icons/check-check";
import { ChevronDownIcon } from "@/components/icons/chevron-down";
import { ChevronLeftIcon } from "@/components/icons/chevron-left";
import { ChevronRightIcon } from "@/components/icons/chevron-right";
import { ChevronUpIcon } from "@/components/icons/chevron-up";
import { ChevronsUpDownIcon } from "@/components/icons/chevrons-up-down";
import { CircleAlertIcon } from "@/components/icons/circle-alert";
import { CircleCheckIcon } from "@/components/icons/circle-check";
import { CircleDashedIcon } from "@/components/icons/circle-dashed";
import { CircleDotIcon } from "@/components/icons/circle-dot";
import { ClipboardIcon } from "@/components/icons/clipboard";
import { ClockIcon } from "@/components/icons/clock";
import { CloudAlertIcon } from "@/components/icons/cloud-alert";
import { ColumnsIcon } from "@/components/icons/columns";
import { CommandIcon } from "@/components/icons/command";
import { CopyIcon } from "@/components/icons/copy";
import { CornerDownLeftIcon } from "@/components/icons/corner-down-left";
import { CreditCardIcon } from "@/components/icons/credit-card";
import { DownloadIcon } from "@/components/icons/download";
import { ExpandIcon } from "@/components/icons/expand";
import { EyeIcon } from "@/components/icons/eye";
import { EyeOffIcon } from "@/components/icons/eye-off";
import { FileIcon } from "@/components/icons/file";
import { FileCodeIcon } from "@/components/icons/file-code";
import { FileQuestionIcon } from "@/components/icons/file-question";
import { FileTextIcon } from "@/components/icons/file-text";
import { FileUpIcon } from "@/components/icons/file-up";
import { FilterIcon } from "@/components/icons/filter";
import { FolderIcon } from "@/components/icons/folder";
import { FolderOpenIcon } from "@/components/icons/folder-open";
import { ForwardIcon } from "@/components/icons/forward";
import { GitBranchIcon } from "@/components/icons/git-branch";
import { GitCommitIcon } from "@/components/icons/git-commit";
import { GitPullRequestIcon } from "@/components/icons/git-pull-request";
import { GlobeIcon } from "@/components/icons/globe";
import { GraduationCapIcon } from "@/components/icons/graduation-cap";
import { GridIcon } from "@/components/icons/grid";
import { GripVerticalIcon } from "@/components/icons/grip-vertical";
import { HashIcon } from "@/components/icons/hash";
import { HeadphonesIcon } from "@/components/icons/headphones";
import { HomeIcon } from "@/components/icons/home";
import type { IconProps } from "@/components/icons/icon";
import { ImageIcon } from "@/components/icons/image";
import { InboxIcon } from "@/components/icons/inbox";
import { InfoIcon } from "@/components/icons/info";
import { ItalicIcon } from "@/components/icons/italic";
import { KanbanIcon } from "@/components/icons/kanban";
import { KeyIcon } from "@/components/icons/key";
import { LandmarkIcon } from "@/components/icons/landmark";
import { LayoutIcon } from "@/components/icons/layout";
import { LinkIcon } from "@/components/icons/link";
import { ListIcon } from "@/components/icons/list";
import { ListChecksIcon } from "@/components/icons/list-checks";
import { ListOrderedIcon } from "@/components/icons/list-ordered";
import { LoaderIcon } from "@/components/icons/loader";
import { LocateIcon } from "@/components/icons/locate";
import { LockIcon } from "@/components/icons/lock";
import { LogOutIcon } from "@/components/icons/log-out";
import { MailIcon } from "@/components/icons/mail";
import { MapPinIcon } from "@/components/icons/map-pin";
import { MenuIcon } from "@/components/icons/menu";
import { MessageIcon } from "@/components/icons/message";
import { MessageTextIcon } from "@/components/icons/message-text";
import { MinusIcon } from "@/components/icons/minus";
import { MonitorIcon } from "@/components/icons/monitor";
import { MoonIcon } from "@/components/icons/moon";
import { MoreIcon } from "@/components/icons/more";
import { PackageCheckIcon } from "@/components/icons/package-check";
import { PanelLeftIcon } from "@/components/icons/panel-left";
import { PaperclipIcon } from "@/components/icons/paperclip";
import { PauseIcon } from "@/components/icons/pause";
import { PencilIcon } from "@/components/icons/pencil";
import { PinIcon } from "@/components/icons/pin";
import { PlayIcon } from "@/components/icons/play";
import { PlusIcon } from "@/components/icons/plus";
import { PrinterIcon } from "@/components/icons/printer";
import { ReceiptIcon } from "@/components/icons/receipt";
import { RedoIcon } from "@/components/icons/redo";
import { ReplyIcon } from "@/components/icons/reply";
import { ReplyAllIcon } from "@/components/icons/reply-all";
import { RocketIcon } from "@/components/icons/rocket";
import { RotateCcwIcon } from "@/components/icons/rotate-ccw";
import { RowsIcon } from "@/components/icons/rows";
import { SearchIcon } from "@/components/icons/search";
import { SendIcon } from "@/components/icons/send";
import { ServiceBellIcon } from "@/components/icons/service-bell";
import { SettingsIcon } from "@/components/icons/settings";
import { ShapesIcon } from "@/components/icons/shapes";
import { ShareIcon } from "@/components/icons/share";
import { ShieldIcon } from "@/components/icons/shield";
import { ShirtIcon } from "@/components/icons/shirt";
import { SlidersIcon } from "@/components/icons/sliders";
import { SmartphoneIcon } from "@/components/icons/smartphone";
import { SparklesIcon } from "@/components/icons/sparkles";
import { SquareIcon } from "@/components/icons/square";
import { SquarePenIcon } from "@/components/icons/square-pen";
import { StarIcon } from "@/components/icons/star";
import { StoreIcon } from "@/components/icons/store";
import { SunIcon } from "@/components/icons/sun";
import { SwatchBookIcon } from "@/components/icons/swatch-book";
import { TabletIcon } from "@/components/icons/tablet";
import { TagIcon } from "@/components/icons/tag";
import { TerminalIcon } from "@/components/icons/terminal";
import { ThumbsDownIcon } from "@/components/icons/thumbs-down";
import { ThumbsUpIcon } from "@/components/icons/thumbs-up";
import { TrashIcon } from "@/components/icons/trash";
import { TriangleAlertIcon } from "@/components/icons/triangle-alert";
import { TrophyIcon } from "@/components/icons/trophy";
import { TruckIcon } from "@/components/icons/truck";
import { UnderlineIcon } from "@/components/icons/underline";
import { UndoIcon } from "@/components/icons/undo";
import { UploadIcon } from "@/components/icons/upload";
import { UserIcon } from "@/components/icons/user";
import { UserMinusIcon } from "@/components/icons/user-minus";
import { UserPlusIcon } from "@/components/icons/user-plus";
import { UsersIcon } from "@/components/icons/users";
import { XIcon } from "@/components/icons/x";
import type { IconName } from "@/lib/icons";

export const DRAWINGS: Record<IconName, ComponentType<IconProps>> = {
  "align-center": AlignCenterIcon,
  "align-left": AlignLeftIcon,
  "align-right": AlignRightIcon,
  "app-window": AppWindowIcon,
  archive: ArchiveIcon,
  "arrow-down": ArrowDownIcon,
  "arrow-down-right": ArrowDownRightIcon,
  "arrow-left": ArrowLeftIcon,
  "arrow-right": ArrowRightIcon,
  "arrow-up": ArrowUpIcon,
  "arrow-up-down": ArrowUpDownIcon,
  "arrow-up-right": ArrowUpRightIcon,
  "at-sign": AtSignIcon,
  "bar-chart": BarChartIcon,
  bell: BellIcon,
  "bell-ring": BellRingIcon,
  blocks: BlocksIcon,
  bold: BoldIcon,
  "book-open": BookOpenIcon,
  bookmark: BookmarkIcon,
  bot: BotIcon,
  box: BoxIcon,
  braces: BracesIcon,
  bug: BugIcon,
  calendar: CalendarIcon,
  check: CheckIcon,
  "check-check": CheckCheckIcon,
  "chevron-down": ChevronDownIcon,
  "chevron-left": ChevronLeftIcon,
  "chevron-right": ChevronRightIcon,
  "chevron-up": ChevronUpIcon,
  "chevrons-up-down": ChevronsUpDownIcon,
  "circle-alert": CircleAlertIcon,
  "circle-check": CircleCheckIcon,
  "circle-dashed": CircleDashedIcon,
  "circle-dot": CircleDotIcon,
  clipboard: ClipboardIcon,
  clock: ClockIcon,
  "cloud-alert": CloudAlertIcon,
  columns: ColumnsIcon,
  command: CommandIcon,
  copy: CopyIcon,
  "corner-down-left": CornerDownLeftIcon,
  "credit-card": CreditCardIcon,
  download: DownloadIcon,
  expand: ExpandIcon,
  eye: EyeIcon,
  "eye-off": EyeOffIcon,
  file: FileIcon,
  "file-code": FileCodeIcon,
  "file-question": FileQuestionIcon,
  "file-text": FileTextIcon,
  "file-up": FileUpIcon,
  filter: FilterIcon,
  folder: FolderIcon,
  "folder-open": FolderOpenIcon,
  forward: ForwardIcon,
  "git-branch": GitBranchIcon,
  "git-commit": GitCommitIcon,
  "git-pull-request": GitPullRequestIcon,
  globe: GlobeIcon,
  "graduation-cap": GraduationCapIcon,
  grid: GridIcon,
  "grip-vertical": GripVerticalIcon,
  hash: HashIcon,
  headphones: HeadphonesIcon,
  home: HomeIcon,
  image: ImageIcon,
  inbox: InboxIcon,
  info: InfoIcon,
  italic: ItalicIcon,
  kanban: KanbanIcon,
  key: KeyIcon,
  landmark: LandmarkIcon,
  layout: LayoutIcon,
  link: LinkIcon,
  list: ListIcon,
  "list-checks": ListChecksIcon,
  "list-ordered": ListOrderedIcon,
  loader: LoaderIcon,
  locate: LocateIcon,
  lock: LockIcon,
  "log-out": LogOutIcon,
  mail: MailIcon,
  "map-pin": MapPinIcon,
  menu: MenuIcon,
  message: MessageIcon,
  "message-text": MessageTextIcon,
  minus: MinusIcon,
  monitor: MonitorIcon,
  moon: MoonIcon,
  more: MoreIcon,
  "package-check": PackageCheckIcon,
  "panel-left": PanelLeftIcon,
  paperclip: PaperclipIcon,
  pause: PauseIcon,
  pencil: PencilIcon,
  pin: PinIcon,
  play: PlayIcon,
  plus: PlusIcon,
  printer: PrinterIcon,
  receipt: ReceiptIcon,
  redo: RedoIcon,
  reply: ReplyIcon,
  "reply-all": ReplyAllIcon,
  rocket: RocketIcon,
  "rotate-ccw": RotateCcwIcon,
  rows: RowsIcon,
  search: SearchIcon,
  send: SendIcon,
  "service-bell": ServiceBellIcon,
  settings: SettingsIcon,
  shapes: ShapesIcon,
  share: ShareIcon,
  shield: ShieldIcon,
  shirt: ShirtIcon,
  sliders: SlidersIcon,
  smartphone: SmartphoneIcon,
  sparkles: SparklesIcon,
  square: SquareIcon,
  "square-pen": SquarePenIcon,
  star: StarIcon,
  store: StoreIcon,
  sun: SunIcon,
  "swatch-book": SwatchBookIcon,
  tablet: TabletIcon,
  tag: TagIcon,
  terminal: TerminalIcon,
  "thumbs-down": ThumbsDownIcon,
  "thumbs-up": ThumbsUpIcon,
  trash: TrashIcon,
  "triangle-alert": TriangleAlertIcon,
  trophy: TrophyIcon,
  truck: TruckIcon,
  underline: UnderlineIcon,
  undo: UndoIcon,
  upload: UploadIcon,
  user: UserIcon,
  "user-minus": UserMinusIcon,
  "user-plus": UserPlusIcon,
  users: UsersIcon,
  x: XIcon,
};
