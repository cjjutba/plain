/* Each icon's drawing by name, for the library page. A new icon gets a line here and in lib/icons.ts. */
import type { ComponentType } from "react";

import { AbacusIcon } from "@/components/icons/abacus";
import { ActivityIcon } from "@/components/icons/activity";
import { AirConditionerIcon } from "@/components/icons/air-conditioner";
import { AlarmClockIcon } from "@/components/icons/alarm-clock";
import { AlignCenterIcon } from "@/components/icons/align-center";
import { AlignJustifyIcon } from "@/components/icons/align-justify";
import { AlignLeftIcon } from "@/components/icons/align-left";
import { AlignRightIcon } from "@/components/icons/align-right";
import { AmbulanceIcon } from "@/components/icons/ambulance";
import { AmericanFootballIcon } from "@/components/icons/american-football";
import { AmpersandIcon } from "@/components/icons/ampersand";
import { AnchorIcon } from "@/components/icons/anchor";
import { ApertureIcon } from "@/components/icons/aperture";
import { AppWindowIcon } from "@/components/icons/app-window";
import { AppleIcon } from "@/components/icons/apple";
import { ArchiveIcon } from "@/components/icons/archive";
import { AreaChartIcon } from "@/components/icons/area-chart";
import { ArmchairIcon } from "@/components/icons/armchair";
import { ArrowDownIcon } from "@/components/icons/arrow-down";
import { ArrowDownLeftIcon } from "@/components/icons/arrow-down-left";
import { ArrowDownRightIcon } from "@/components/icons/arrow-down-right";
import { ArrowDownToLineIcon } from "@/components/icons/arrow-down-to-line";
import { ArrowLeftIcon } from "@/components/icons/arrow-left";
import { ArrowLeftRightIcon } from "@/components/icons/arrow-left-right";
import { ArrowLeftToLineIcon } from "@/components/icons/arrow-left-to-line";
import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { ArrowRightToLineIcon } from "@/components/icons/arrow-right-to-line";
import { ArrowUpIcon } from "@/components/icons/arrow-up";
import { ArrowUpDownIcon } from "@/components/icons/arrow-up-down";
import { ArrowUpLeftIcon } from "@/components/icons/arrow-up-left";
import { ArrowUpRightIcon } from "@/components/icons/arrow-up-right";
import { ArrowUpToLineIcon } from "@/components/icons/arrow-up-to-line";
import { AsteriskIcon } from "@/components/icons/asterisk";
import { AtSignIcon } from "@/components/icons/at-sign";
import { AtomIcon } from "@/components/icons/atom";
import { AudioLinesIcon } from "@/components/icons/audio-lines";
import { AwardIcon } from "@/components/icons/award";
import { AxeIcon } from "@/components/icons/axe";
import { BabyIcon } from "@/components/icons/baby";
import { BackpackIcon } from "@/components/icons/backpack";
import { BadgeCheckIcon } from "@/components/icons/badge-check";
import { BadgePercentIcon } from "@/components/icons/badge-percent";
import { BanIcon } from "@/components/icons/ban";
import { BananaIcon } from "@/components/icons/banana";
import { BandageIcon } from "@/components/icons/bandage";
import { BanknoteIcon } from "@/components/icons/banknote";
import { BarChartIcon } from "@/components/icons/bar-chart";
import { BarcodeIcon } from "@/components/icons/barcode";
import { BarrierIcon } from "@/components/icons/barrier";
import { BaseballIcon } from "@/components/icons/baseball";
import { BasketIcon } from "@/components/icons/basket";
import { BasketballIcon } from "@/components/icons/basketball";
import { BathroomScaleIcon } from "@/components/icons/bathroom-scale";
import { BathtubIcon } from "@/components/icons/bathtub";
import { BatteryIcon } from "@/components/icons/battery";
import { BatteryChargingIcon } from "@/components/icons/battery-charging";
import { BatteryFullIcon } from "@/components/icons/battery-full";
import { BatteryLowIcon } from "@/components/icons/battery-low";
import { BatteryMediumIcon } from "@/components/icons/battery-medium";
import { BeachIcon } from "@/components/icons/beach";
import { BedIcon } from "@/components/icons/bed";
import { BeerIcon } from "@/components/icons/beer";
import { BellIcon } from "@/components/icons/bell";
import { BellOffIcon } from "@/components/icons/bell-off";
import { BellRingIcon } from "@/components/icons/bell-ring";
import { BikeIcon } from "@/components/icons/bike";
import { BinaryIcon } from "@/components/icons/binary";
import { BirdIcon } from "@/components/icons/bird";
import { BlocksIcon } from "@/components/icons/blocks";
import { BluetoothIcon } from "@/components/icons/bluetooth";
import { BoldIcon } from "@/components/icons/bold";
import { BoneIcon } from "@/components/icons/bone";
import { BookIcon } from "@/components/icons/book";
import { BookOpenIcon } from "@/components/icons/book-open";
import { BookmarkIcon } from "@/components/icons/bookmark";
import { BookmarkCheckIcon } from "@/components/icons/bookmark-check";
import { BookmarkPlusIcon } from "@/components/icons/bookmark-plus";
import { BotIcon } from "@/components/icons/bot";
import { BottleIcon } from "@/components/icons/bottle";
import { BowlingIcon } from "@/components/icons/bowling";
import { BoxIcon } from "@/components/icons/box";
import { BracesIcon } from "@/components/icons/braces";
import { BracketsIcon } from "@/components/icons/brackets";
import { BrainIcon } from "@/components/icons/brain";
import { BreadIcon } from "@/components/icons/bread";
import { BridgeIcon } from "@/components/icons/bridge";
import { BriefcaseIcon } from "@/components/icons/briefcase";
import { BroomIcon } from "@/components/icons/broom";
import { BrushIcon } from "@/components/icons/brush";
import { BucketIcon } from "@/components/icons/bucket";
import { BugIcon } from "@/components/icons/bug";
import { BuildingIcon } from "@/components/icons/building";
import { BurgerIcon } from "@/components/icons/burger";
import { BusIcon } from "@/components/icons/bus";
import { ButterflyIcon } from "@/components/icons/butterfly";
import { CactusIcon } from "@/components/icons/cactus";
import { CakeIcon } from "@/components/icons/cake";
import { CakeSliceIcon } from "@/components/icons/cake-slice";
import { CalculatorIcon } from "@/components/icons/calculator";
import { CalendarIcon } from "@/components/icons/calendar";
import { CalendarCheckIcon } from "@/components/icons/calendar-check";
import { CalendarClockIcon } from "@/components/icons/calendar-clock";
import { CalendarDaysIcon } from "@/components/icons/calendar-days";
import { CalendarHeartIcon } from "@/components/icons/calendar-heart";
import { CalendarMinusIcon } from "@/components/icons/calendar-minus";
import { CalendarPlusIcon } from "@/components/icons/calendar-plus";
import { CalendarXIcon } from "@/components/icons/calendar-x";
import { CameraIcon } from "@/components/icons/camera";
import { CameraOffIcon } from "@/components/icons/camera-off";
import { CampfireIcon } from "@/components/icons/campfire";
import { CandleIcon } from "@/components/icons/candle";
import { CandlestickChartIcon } from "@/components/icons/candlestick-chart";
import { CandyIcon } from "@/components/icons/candy";
import { CaptionsIcon } from "@/components/icons/captions";
import { CarIcon } from "@/components/icons/car";
import { CarrotIcon } from "@/components/icons/carrot";
import { CastIcon } from "@/components/icons/cast";
import { CastleIcon } from "@/components/icons/castle";
import { CatIcon } from "@/components/icons/cat";
import { CeilingLampIcon } from "@/components/icons/ceiling-lamp";
import { CertificateIcon } from "@/components/icons/certificate";
import { CheckIcon } from "@/components/icons/check";
import { CheckCheckIcon } from "@/components/icons/check-check";
import { CheeseIcon } from "@/components/icons/cheese";
import { ChefHatIcon } from "@/components/icons/chef-hat";
import { CherryIcon } from "@/components/icons/cherry";
import { ChessPawnIcon } from "@/components/icons/chess-pawn";
import { ChessRookIcon } from "@/components/icons/chess-rook";
import { ChevronDownIcon } from "@/components/icons/chevron-down";
import { ChevronLeftIcon } from "@/components/icons/chevron-left";
import { ChevronRightIcon } from "@/components/icons/chevron-right";
import { ChevronUpIcon } from "@/components/icons/chevron-up";
import { ChevronsDownIcon } from "@/components/icons/chevrons-down";
import { ChevronsLeftIcon } from "@/components/icons/chevrons-left";
import { ChevronsRightIcon } from "@/components/icons/chevrons-right";
import { ChevronsUpIcon } from "@/components/icons/chevrons-up";
import { ChevronsUpDownIcon } from "@/components/icons/chevrons-up-down";
import { ChurchIcon } from "@/components/icons/church";
import { CircleIcon } from "@/components/icons/circle";
import { CircleAlertIcon } from "@/components/icons/circle-alert";
import { CircleArrowDownIcon } from "@/components/icons/circle-arrow-down";
import { CircleArrowLeftIcon } from "@/components/icons/circle-arrow-left";
import { CircleArrowRightIcon } from "@/components/icons/circle-arrow-right";
import { CircleArrowUpIcon } from "@/components/icons/circle-arrow-up";
import { CircleCheckIcon } from "@/components/icons/circle-check";
import { CircleDashedIcon } from "@/components/icons/circle-dashed";
import { CircleDollarIcon } from "@/components/icons/circle-dollar";
import { CircleDotIcon } from "@/components/icons/circle-dot";
import { CircleEuroIcon } from "@/components/icons/circle-euro";
import { CircleHelpIcon } from "@/components/icons/circle-help";
import { CircleMinusIcon } from "@/components/icons/circle-minus";
import { CirclePauseIcon } from "@/components/icons/circle-pause";
import { CirclePlayIcon } from "@/components/icons/circle-play";
import { CirclePlusIcon } from "@/components/icons/circle-plus";
import { CirclePoundIcon } from "@/components/icons/circle-pound";
import { CircleStopIcon } from "@/components/icons/circle-stop";
import { CircleUserIcon } from "@/components/icons/circle-user";
import { CircleXIcon } from "@/components/icons/circle-x";
import { CircleYenIcon } from "@/components/icons/circle-yen";
import { CitrusIcon } from "@/components/icons/citrus";
import { CityIcon } from "@/components/icons/city";
import { ClapperboardIcon } from "@/components/icons/clapperboard";
import { ClipboardIcon } from "@/components/icons/clipboard";
import { ClipboardCheckIcon } from "@/components/icons/clipboard-check";
import { ClipboardListIcon } from "@/components/icons/clipboard-list";
import { ClockIcon } from "@/components/icons/clock";
import { ClockAlertIcon } from "@/components/icons/clock-alert";
import { ClockPlusIcon } from "@/components/icons/clock-plus";
import { CloudIcon } from "@/components/icons/cloud";
import { CloudAlertIcon } from "@/components/icons/cloud-alert";
import { CloudCheckIcon } from "@/components/icons/cloud-check";
import { CloudDownloadIcon } from "@/components/icons/cloud-download";
import { CloudFogIcon } from "@/components/icons/cloud-fog";
import { CloudLightningIcon } from "@/components/icons/cloud-lightning";
import { CloudMoonIcon } from "@/components/icons/cloud-moon";
import { CloudOffIcon } from "@/components/icons/cloud-off";
import { CloudRainIcon } from "@/components/icons/cloud-rain";
import { CloudSnowIcon } from "@/components/icons/cloud-snow";
import { CloudSunIcon } from "@/components/icons/cloud-sun";
import { CloudUploadIcon } from "@/components/icons/cloud-upload";
import { CloudXIcon } from "@/components/icons/cloud-x";
import { CloverIcon } from "@/components/icons/clover";
import { ClubIcon } from "@/components/icons/club";
import { CodeIcon } from "@/components/icons/code";
import { CoffeeIcon } from "@/components/icons/coffee";
import { CoffeeToGoIcon } from "@/components/icons/coffee-to-go";
import { CoinsIcon } from "@/components/icons/coins";
import { ColumnsIcon } from "@/components/icons/columns";
import { CommandIcon } from "@/components/icons/command";
import { CompassIcon } from "@/components/icons/compass";
import { ContactIcon } from "@/components/icons/contact";
import { ContainerIcon } from "@/components/icons/container";
import { CookieIcon } from "@/components/icons/cookie";
import { CookingPotIcon } from "@/components/icons/cooking-pot";
import { CopyIcon } from "@/components/icons/copy";
import { CornerDownLeftIcon } from "@/components/icons/corner-down-left";
import { CornerDownRightIcon } from "@/components/icons/corner-down-right";
import { CornerUpLeftIcon } from "@/components/icons/corner-up-left";
import { CornerUpRightIcon } from "@/components/icons/corner-up-right";
import { CpuIcon } from "@/components/icons/cpu";
import { CraneIcon } from "@/components/icons/crane";
import { CreditCardIcon } from "@/components/icons/credit-card";
import { CropIcon } from "@/components/icons/crop";
import { CrosshairIcon } from "@/components/icons/crosshair";
import { CrownIcon } from "@/components/icons/crown";
import { CursorIcon } from "@/components/icons/cursor";
import { CursorClickIcon } from "@/components/icons/cursor-click";
import { DatabaseIcon } from "@/components/icons/database";
import { DeskIcon } from "@/components/icons/desk";
import { DiamondIcon } from "@/components/icons/diamond";
import { DiceIcon } from "@/components/icons/dice";
import { DiscIcon } from "@/components/icons/disc";
import { DivideIcon } from "@/components/icons/divide";
import { DnaIcon } from "@/components/icons/dna";
import { DogIcon } from "@/components/icons/dog";
import { DollarSignIcon } from "@/components/icons/dollar-sign";
import { DonutIcon } from "@/components/icons/donut";
import { DonutChartIcon } from "@/components/icons/donut-chart";
import { DoorIcon } from "@/components/icons/door";
import { DoorOpenIcon } from "@/components/icons/door-open";
import { DownloadIcon } from "@/components/icons/download";
import { DropletIcon } from "@/components/icons/droplet";
import { DropletsIcon } from "@/components/icons/droplets";
import { DrumstickIcon } from "@/components/icons/drumstick";
import { DumbbellIcon } from "@/components/icons/dumbbell";
import { EarIcon } from "@/components/icons/ear";
import { EggIcon } from "@/components/icons/egg";
import { ElevatorIcon } from "@/components/icons/elevator";
import { EqualIcon } from "@/components/icons/equal";
import { EraserIcon } from "@/components/icons/eraser";
import { EvChargerIcon } from "@/components/icons/ev-charger";
import { ExpandIcon } from "@/components/icons/expand";
import { EyeIcon } from "@/components/icons/eye";
import { EyeOffIcon } from "@/components/icons/eye-off";
import { FaceMaskIcon } from "@/components/icons/face-mask";
import { FactoryIcon } from "@/components/icons/factory";
import { FanIcon } from "@/components/icons/fan";
import { FastForwardIcon } from "@/components/icons/fast-forward";
import { FaucetIcon } from "@/components/icons/faucet";
import { FeatherIcon } from "@/components/icons/feather";
import { FenceIcon } from "@/components/icons/fence";
import { FileIcon } from "@/components/icons/file";
import { FileChartIcon } from "@/components/icons/file-chart";
import { FileCheckIcon } from "@/components/icons/file-check";
import { FileCodeIcon } from "@/components/icons/file-code";
import { FileDownIcon } from "@/components/icons/file-down";
import { FileHeartIcon } from "@/components/icons/file-heart";
import { FileLockIcon } from "@/components/icons/file-lock";
import { FileMinusIcon } from "@/components/icons/file-minus";
import { FilePlusIcon } from "@/components/icons/file-plus";
import { FileQuestionIcon } from "@/components/icons/file-question";
import { FileSearchIcon } from "@/components/icons/file-search";
import { FileTextIcon } from "@/components/icons/file-text";
import { FileUpIcon } from "@/components/icons/file-up";
import { FileUserIcon } from "@/components/icons/file-user";
import { FileXIcon } from "@/components/icons/file-x";
import { FilesIcon } from "@/components/icons/files";
import { FilmIcon } from "@/components/icons/film";
import { FilterIcon } from "@/components/icons/filter";
import { FingerprintIcon } from "@/components/icons/fingerprint";
import { FireExtinguisherIcon } from "@/components/icons/fire-extinguisher";
import { FirstAidKitIcon } from "@/components/icons/first-aid-kit";
import { FishIcon } from "@/components/icons/fish";
import { FlagIcon } from "@/components/icons/flag";
import { FlameIcon } from "@/components/icons/flame";
import { FlashlightIcon } from "@/components/icons/flashlight";
import { FlaskIcon } from "@/components/icons/flask";
import { FlaskRoundIcon } from "@/components/icons/flask-round";
import { FlowerIcon } from "@/components/icons/flower";
import { FolderIcon } from "@/components/icons/folder";
import { FolderCheckIcon } from "@/components/icons/folder-check";
import { FolderDownIcon } from "@/components/icons/folder-down";
import { FolderHeartIcon } from "@/components/icons/folder-heart";
import { FolderLockIcon } from "@/components/icons/folder-lock";
import { FolderMinusIcon } from "@/components/icons/folder-minus";
import { FolderOpenIcon } from "@/components/icons/folder-open";
import { FolderPlusIcon } from "@/components/icons/folder-plus";
import { FolderUpIcon } from "@/components/icons/folder-up";
import { FolderXIcon } from "@/components/icons/folder-x";
import { FoldersIcon } from "@/components/icons/folders";
import { FootprintsIcon } from "@/components/icons/footprints";
import { ForkliftIcon } from "@/components/icons/forklift";
import { ForwardIcon } from "@/components/icons/forward";
import { FrameIcon } from "@/components/icons/frame";
import { FriedEggIcon } from "@/components/icons/fried-egg";
import { FriesIcon } from "@/components/icons/fries";
import { FrownIcon } from "@/components/icons/frown";
import { FuelIcon } from "@/components/icons/fuel";
import { FunctionIcon } from "@/components/icons/function";
import { FunnelIcon } from "@/components/icons/funnel";
import { GamepadIcon } from "@/components/icons/gamepad";
import { GanttChartIcon } from "@/components/icons/gantt-chart";
import { GaugeIcon } from "@/components/icons/gauge";
import { GavelIcon } from "@/components/icons/gavel";
import { GemIcon } from "@/components/icons/gem";
import { GhostIcon } from "@/components/icons/ghost";
import { GiftIcon } from "@/components/icons/gift";
import { GitBranchIcon } from "@/components/icons/git-branch";
import { GitCommitIcon } from "@/components/icons/git-commit";
import { GitForkIcon } from "@/components/icons/git-fork";
import { GitMergeIcon } from "@/components/icons/git-merge";
import { GitPullRequestIcon } from "@/components/icons/git-pull-request";
import { GlassesIcon } from "@/components/icons/glasses";
import { GlobeIcon } from "@/components/icons/globe";
import { GolfIcon } from "@/components/icons/golf";
import { GraduationCapIcon } from "@/components/icons/graduation-cap";
import { GrapeIcon } from "@/components/icons/grape";
import { GridIcon } from "@/components/icons/grid";
import { GripVerticalIcon } from "@/components/icons/grip-vertical";
import { GuitarIcon } from "@/components/icons/guitar";
import { HammerIcon } from "@/components/icons/hammer";
import { HandCoinsIcon } from "@/components/icons/hand-coins";
import { HandshakeIcon } from "@/components/icons/handshake";
import { HangerIcon } from "@/components/icons/hanger";
import { HardDriveIcon } from "@/components/icons/hard-drive";
import { HardHatIcon } from "@/components/icons/hard-hat";
import { HashIcon } from "@/components/icons/hash";
import { HeadingIcon } from "@/components/icons/heading";
import { HeadphonesIcon } from "@/components/icons/headphones";
import { HeartIcon } from "@/components/icons/heart";
import { HeartOffIcon } from "@/components/icons/heart-off";
import { HeartPulseIcon } from "@/components/icons/heart-pulse";
import { HelicopterIcon } from "@/components/icons/helicopter";
import { HexagonIcon } from "@/components/icons/hexagon";
import { HighlighterIcon } from "@/components/icons/highlighter";
import { HistoryIcon } from "@/components/icons/history";
import { HomeIcon } from "@/components/icons/home";
import { HospitalIcon } from "@/components/icons/hospital";
import { HotAirBalloonIcon } from "@/components/icons/hot-air-balloon";
import { HourglassIcon } from "@/components/icons/hourglass";
import { IceCreamIcon } from "@/components/icons/ice-cream";
import { IdCardIcon } from "@/components/icons/id-card";
import { ImageIcon } from "@/components/icons/image";
import { ImagePlusIcon } from "@/components/icons/image-plus";
import { ImagesIcon } from "@/components/icons/images";
import { InboxIcon } from "@/components/icons/inbox";
import { IndentIcon } from "@/components/icons/indent";
import { InfinityIcon } from "@/components/icons/infinity";
import { InfoIcon } from "@/components/icons/info";
import { IronIcon } from "@/components/icons/iron";
import { ItalicIcon } from "@/components/icons/italic";
import { JoystickIcon } from "@/components/icons/joystick";
import { KanbanIcon } from "@/components/icons/kanban";
import { KettleIcon } from "@/components/icons/kettle";
import { KeyIcon } from "@/components/icons/key";
import { KeyboardIcon } from "@/components/icons/keyboard";
import { KiteIcon } from "@/components/icons/kite";
import { LadderIcon } from "@/components/icons/ladder";
import { LampIcon } from "@/components/icons/lamp";
import { LandmarkIcon } from "@/components/icons/landmark";
import { LanguagesIcon } from "@/components/icons/languages";
import { LaptopIcon } from "@/components/icons/laptop";
import { LassoIcon } from "@/components/icons/lasso";
import { LaughIcon } from "@/components/icons/laugh";
import { LayersIcon } from "@/components/icons/layers";
import { LayoutIcon } from "@/components/icons/layout";
import { LeafIcon } from "@/components/icons/leaf";
import { LibraryIcon } from "@/components/icons/library";
import { LifebuoyIcon } from "@/components/icons/lifebuoy";
import { LightbulbIcon } from "@/components/icons/lightbulb";
import { LighthouseIcon } from "@/components/icons/lighthouse";
import { LineChartIcon } from "@/components/icons/line-chart";
import { LinkIcon } from "@/components/icons/link";
import { LinkOffIcon } from "@/components/icons/link-off";
import { ListIcon } from "@/components/icons/list";
import { ListChecksIcon } from "@/components/icons/list-checks";
import { ListOrderedIcon } from "@/components/icons/list-ordered";
import { LoaderIcon } from "@/components/icons/loader";
import { LocateIcon } from "@/components/icons/locate";
import { LockIcon } from "@/components/icons/lock";
import { LockOpenIcon } from "@/components/icons/lock-open";
import { LogInIcon } from "@/components/icons/log-in";
import { LogOutIcon } from "@/components/icons/log-out";
import { LollipopIcon } from "@/components/icons/lollipop";
import { LuggageIcon } from "@/components/icons/luggage";
import { LungsIcon } from "@/components/icons/lungs";
import { MagnetIcon } from "@/components/icons/magnet";
import { MailIcon } from "@/components/icons/mail";
import { MailCheckIcon } from "@/components/icons/mail-check";
import { MailOpenIcon } from "@/components/icons/mail-open";
import { MailPlusIcon } from "@/components/icons/mail-plus";
import { MapIcon } from "@/components/icons/map";
import { MapPinIcon } from "@/components/icons/map-pin";
import { MapPinCheckIcon } from "@/components/icons/map-pin-check";
import { MapPinPlusIcon } from "@/components/icons/map-pin-plus";
import { MapPinXIcon } from "@/components/icons/map-pin-x";
import { MartiniIcon } from "@/components/icons/martini";
import { MaximizeIcon } from "@/components/icons/maximize";
import { MedalIcon } from "@/components/icons/medal";
import { MegaphoneIcon } from "@/components/icons/megaphone";
import { MehIcon } from "@/components/icons/meh";
import { MenuIcon } from "@/components/icons/menu";
import { MergeIcon } from "@/components/icons/merge";
import { MessageIcon } from "@/components/icons/message";
import { MessageCheckIcon } from "@/components/icons/message-check";
import { MessageHeartIcon } from "@/components/icons/message-heart";
import { MessagePlusIcon } from "@/components/icons/message-plus";
import { MessageQuestionIcon } from "@/components/icons/message-question";
import { MessageTextIcon } from "@/components/icons/message-text";
import { MessagesIcon } from "@/components/icons/messages";
import { MicIcon } from "@/components/icons/mic";
import { MicOffIcon } from "@/components/icons/mic-off";
import { MicroscopeIcon } from "@/components/icons/microscope";
import { MicrowaveIcon } from "@/components/icons/microwave";
import { MilkIcon } from "@/components/icons/milk";
import { MinimizeIcon } from "@/components/icons/minimize";
import { MinusIcon } from "@/components/icons/minus";
import { MirrorIcon } from "@/components/icons/mirror";
import { MonitorIcon } from "@/components/icons/monitor";
import { MonitorSmartphoneIcon } from "@/components/icons/monitor-smartphone";
import { MoonIcon } from "@/components/icons/moon";
import { MoreIcon } from "@/components/icons/more";
import { MosqueIcon } from "@/components/icons/mosque";
import { MountainIcon } from "@/components/icons/mountain";
import { MouseIcon } from "@/components/icons/mouse";
import { MoveIcon } from "@/components/icons/move";
import { MushroomIcon } from "@/components/icons/mushroom";
import { MusicIcon } from "@/components/icons/music";
import { NavigationIcon } from "@/components/icons/navigation";
import { NetworkIcon } from "@/components/icons/network";
import { NoodlesIcon } from "@/components/icons/noodles";
import { NoteIcon } from "@/components/icons/note";
import { NotebookIcon } from "@/components/icons/notebook";
import { NutIcon } from "@/components/icons/nut";
import { OctagonIcon } from "@/components/icons/octagon";
import { OutdentIcon } from "@/components/icons/outdent";
import { OvenIcon } from "@/components/icons/oven";
import { PackageIcon } from "@/components/icons/package";
import { PackageCheckIcon } from "@/components/icons/package-check";
import { PackageOpenIcon } from "@/components/icons/package-open";
import { PaintBucketIcon } from "@/components/icons/paint-bucket";
import { PaintRollerIcon } from "@/components/icons/paint-roller";
import { PaletteIcon } from "@/components/icons/palette";
import { PalmTreeIcon } from "@/components/icons/palm-tree";
import { PanelBottomIcon } from "@/components/icons/panel-bottom";
import { PanelLeftIcon } from "@/components/icons/panel-left";
import { PanelRightIcon } from "@/components/icons/panel-right";
import { PanelTopIcon } from "@/components/icons/panel-top";
import { PaperclipIcon } from "@/components/icons/paperclip";
import { ParachuteIcon } from "@/components/icons/parachute";
import { ParkingIcon } from "@/components/icons/parking";
import { PartyPopperIcon } from "@/components/icons/party-popper";
import { PassportIcon } from "@/components/icons/passport";
import { PauseIcon } from "@/components/icons/pause";
import { PawIcon } from "@/components/icons/paw";
import { PenToolIcon } from "@/components/icons/pen-tool";
import { PencilIcon } from "@/components/icons/pencil";
import { PentagonIcon } from "@/components/icons/pentagon";
import { PercentIcon } from "@/components/icons/percent";
import { PhoneIcon } from "@/components/icons/phone";
import { PhoneIncomingIcon } from "@/components/icons/phone-incoming";
import { PhoneOffIcon } from "@/components/icons/phone-off";
import { PhoneOutgoingIcon } from "@/components/icons/phone-outgoing";
import { PiIcon } from "@/components/icons/pi";
import { PianoIcon } from "@/components/icons/piano";
import { PickaxeIcon } from "@/components/icons/pickaxe";
import { PictureInPictureIcon } from "@/components/icons/picture-in-picture";
import { PieChartIcon } from "@/components/icons/pie-chart";
import { PiggyBankIcon } from "@/components/icons/piggy-bank";
import { PilcrowIcon } from "@/components/icons/pilcrow";
import { PillIcon } from "@/components/icons/pill";
import { PillBottleIcon } from "@/components/icons/pill-bottle";
import { PillsIcon } from "@/components/icons/pills";
import { PinIcon } from "@/components/icons/pin";
import { PingPongIcon } from "@/components/icons/ping-pong";
import { PipetteIcon } from "@/components/icons/pipette";
import { PizzaIcon } from "@/components/icons/pizza";
import { PlaneIcon } from "@/components/icons/plane";
import { PlaneLandingIcon } from "@/components/icons/plane-landing";
import { PlaneTakeoffIcon } from "@/components/icons/plane-takeoff";
import { PlanetIcon } from "@/components/icons/planet";
import { PlantIcon } from "@/components/icons/plant";
import { PlayIcon } from "@/components/icons/play";
import { PlayingCardsIcon } from "@/components/icons/playing-cards";
import { PlugIcon } from "@/components/icons/plug";
import { PlusIcon } from "@/components/icons/plus";
import { PodcastIcon } from "@/components/icons/podcast";
import { PodiumIcon } from "@/components/icons/podium";
import { PopcornIcon } from "@/components/icons/popcorn";
import { PopsicleIcon } from "@/components/icons/popsicle";
import { PowerIcon } from "@/components/icons/power";
import { PresentationIcon } from "@/components/icons/presentation";
import { PrinterIcon } from "@/components/icons/printer";
import { PuzzleIcon } from "@/components/icons/puzzle";
import { QrCodeIcon } from "@/components/icons/qr-code";
import { QuoteIcon } from "@/components/icons/quote";
import { RabbitIcon } from "@/components/icons/rabbit";
import { RadioIcon } from "@/components/icons/radio";
import { RainbowIcon } from "@/components/icons/rainbow";
import { ReceiptIcon } from "@/components/icons/receipt";
import { RecycleIcon } from "@/components/icons/recycle";
import { RedoIcon } from "@/components/icons/redo";
import { RefreshCwIcon } from "@/components/icons/refresh-cw";
import { RefrigeratorIcon } from "@/components/icons/refrigerator";
import { RegexIcon } from "@/components/icons/regex";
import { RepeatIcon } from "@/components/icons/repeat";
import { RepeatOneIcon } from "@/components/icons/repeat-one";
import { ReplyIcon } from "@/components/icons/reply";
import { ReplyAllIcon } from "@/components/icons/reply-all";
import { RewindIcon } from "@/components/icons/rewind";
import { RoadIcon } from "@/components/icons/road";
import { RocketIcon } from "@/components/icons/rocket";
import { RotateCcwIcon } from "@/components/icons/rotate-ccw";
import { RotateCwIcon } from "@/components/icons/rotate-cw";
import { RouteIcon } from "@/components/icons/route";
import { RouterIcon } from "@/components/icons/router";
import { RowsIcon } from "@/components/icons/rows";
import { RulerIcon } from "@/components/icons/ruler";
import { SailboatIcon } from "@/components/icons/sailboat";
import { SaladIcon } from "@/components/icons/salad";
import { SatelliteIcon } from "@/components/icons/satellite";
import { SatelliteDishIcon } from "@/components/icons/satellite-dish";
import { SaucepanIcon } from "@/components/icons/saucepan";
import { SaveIcon } from "@/components/icons/save";
import { SawIcon } from "@/components/icons/saw";
import { ScaleIcon } from "@/components/icons/scale";
import { ScanIcon } from "@/components/icons/scan";
import { ScanFaceIcon } from "@/components/icons/scan-face";
import { ScatterChartIcon } from "@/components/icons/scatter-chart";
import { SchoolIcon } from "@/components/icons/school";
import { ScissorsIcon } from "@/components/icons/scissors";
import { ScooterIcon } from "@/components/icons/scooter";
import { ScrewIcon } from "@/components/icons/screw";
import { ScrewdriverIcon } from "@/components/icons/screwdriver";
import { SearchIcon } from "@/components/icons/search";
import { SendIcon } from "@/components/icons/send";
import { ServerIcon } from "@/components/icons/server";
import { ServiceBellIcon } from "@/components/icons/service-bell";
import { SetSquareIcon } from "@/components/icons/set-square";
import { SettingsIcon } from "@/components/icons/settings";
import { ShapesIcon } from "@/components/icons/shapes";
import { ShareIcon } from "@/components/icons/share";
import { ShieldIcon } from "@/components/icons/shield";
import { ShieldAlertIcon } from "@/components/icons/shield-alert";
import { ShieldOffIcon } from "@/components/icons/shield-off";
import { ShieldPlusIcon } from "@/components/icons/shield-plus";
import { ShieldUserIcon } from "@/components/icons/shield-user";
import { ShipIcon } from "@/components/icons/ship";
import { ShirtIcon } from "@/components/icons/shirt";
import { ShoppingBagIcon } from "@/components/icons/shopping-bag";
import { ShoppingCartIcon } from "@/components/icons/shopping-cart";
import { ShovelIcon } from "@/components/icons/shovel";
import { ShowerIcon } from "@/components/icons/shower";
import { ShrinkIcon } from "@/components/icons/shrink";
import { ShuffleIcon } from "@/components/icons/shuffle";
import { SigmaIcon } from "@/components/icons/sigma";
import { SignalIcon } from "@/components/icons/signal";
import { SignpostIcon } from "@/components/icons/signpost";
import { SimCardIcon } from "@/components/icons/sim-card";
import { SirenIcon } from "@/components/icons/siren";
import { SkateboardIcon } from "@/components/icons/skateboard";
import { SkipBackIcon } from "@/components/icons/skip-back";
import { SkipForwardIcon } from "@/components/icons/skip-forward";
import { SlidersIcon } from "@/components/icons/sliders";
import { SmartphoneIcon } from "@/components/icons/smartphone";
import { SmileIcon } from "@/components/icons/smile";
import { SnailIcon } from "@/components/icons/snail";
import { SnowflakeIcon } from "@/components/icons/snowflake";
import { SoccerBallIcon } from "@/components/icons/soccer-ball";
import { SodaIcon } from "@/components/icons/soda";
import { SofaIcon } from "@/components/icons/sofa";
import { SortAscendingIcon } from "@/components/icons/sort-ascending";
import { SortDescendingIcon } from "@/components/icons/sort-descending";
import { SoupIcon } from "@/components/icons/soup";
import { SpadeIcon } from "@/components/icons/spade";
import { SparklesIcon } from "@/components/icons/sparkles";
import { SpeakerIcon } from "@/components/icons/speaker";
import { SpellCheckIcon } from "@/components/icons/spell-check";
import { SplitIcon } from "@/components/icons/split";
import { SplitViewIcon } from "@/components/icons/split-view";
import { SproutIcon } from "@/components/icons/sprout";
import { SquareIcon } from "@/components/icons/square";
import { SquareCheckIcon } from "@/components/icons/square-check";
import { SquareCodeIcon } from "@/components/icons/square-code";
import { SquareMinusIcon } from "@/components/icons/square-minus";
import { SquarePenIcon } from "@/components/icons/square-pen";
import { SquarePlusIcon } from "@/components/icons/square-plus";
import { SquareXIcon } from "@/components/icons/square-x";
import { StairsIcon } from "@/components/icons/stairs";
import { StarIcon } from "@/components/icons/star";
import { StarOffIcon } from "@/components/icons/star-off";
import { SteakIcon } from "@/components/icons/steak";
import { SteeringWheelIcon } from "@/components/icons/steering-wheel";
import { StethoscopeIcon } from "@/components/icons/stethoscope";
import { StoreIcon } from "@/components/icons/store";
import { StrawberryIcon } from "@/components/icons/strawberry";
import { StrikethroughIcon } from "@/components/icons/strikethrough";
import { SubscriptIcon } from "@/components/icons/subscript";
import { SunIcon } from "@/components/icons/sun";
import { SunriseIcon } from "@/components/icons/sunrise";
import { SunsetIcon } from "@/components/icons/sunset";
import { SuperscriptIcon } from "@/components/icons/superscript";
import { SushiIcon } from "@/components/icons/sushi";
import { SwatchBookIcon } from "@/components/icons/swatch-book";
import { SwimmingIcon } from "@/components/icons/swimming";
import { SwordIcon } from "@/components/icons/sword";
import { SyringeIcon } from "@/components/icons/syringe";
import { TableIcon } from "@/components/icons/table";
import { TabletIcon } from "@/components/icons/tablet";
import { TacoIcon } from "@/components/icons/taco";
import { TagIcon } from "@/components/icons/tag";
import { TapeMeasureIcon } from "@/components/icons/tape-measure";
import { TargetIcon } from "@/components/icons/target";
import { TaxiIcon } from "@/components/icons/taxi";
import { TelescopeIcon } from "@/components/icons/telescope";
import { TennisIcon } from "@/components/icons/tennis";
import { TentIcon } from "@/components/icons/tent";
import { TerminalIcon } from "@/components/icons/terminal";
import { TestTubeIcon } from "@/components/icons/test-tube";
import { TextCursorIcon } from "@/components/icons/text-cursor";
import { TextSizeIcon } from "@/components/icons/text-size";
import { TheaterIcon } from "@/components/icons/theater";
import { ThermometerIcon } from "@/components/icons/thermometer";
import { ThumbsDownIcon } from "@/components/icons/thumbs-down";
import { ThumbsUpIcon } from "@/components/icons/thumbs-up";
import { TicketIcon } from "@/components/icons/ticket";
import { TimerIcon } from "@/components/icons/timer";
import { ToiletIcon } from "@/components/icons/toilet";
import { ToolboxIcon } from "@/components/icons/toolbox";
import { ToothIcon } from "@/components/icons/tooth";
import { ToothbrushIcon } from "@/components/icons/toothbrush";
import { TornadoIcon } from "@/components/icons/tornado";
import { TractorIcon } from "@/components/icons/tractor";
import { TrafficConeIcon } from "@/components/icons/traffic-cone";
import { TrafficLightIcon } from "@/components/icons/traffic-light";
import { TrainIcon } from "@/components/icons/train";
import { TrashIcon } from "@/components/icons/trash";
import { TreeIcon } from "@/components/icons/tree";
import { TreePineIcon } from "@/components/icons/tree-pine";
import { TrendingDownIcon } from "@/components/icons/trending-down";
import { TrendingUpIcon } from "@/components/icons/trending-up";
import { TriangleIcon } from "@/components/icons/triangle";
import { TriangleAlertIcon } from "@/components/icons/triangle-alert";
import { TrophyIcon } from "@/components/icons/trophy";
import { TruckIcon } from "@/components/icons/truck";
import { TulipIcon } from "@/components/icons/tulip";
import { TvIcon } from "@/components/icons/tv";
import { TypeIcon } from "@/components/icons/type";
import { UmbrellaIcon } from "@/components/icons/umbrella";
import { UnderlineIcon } from "@/components/icons/underline";
import { UndoIcon } from "@/components/icons/undo";
import { UploadIcon } from "@/components/icons/upload";
import { UsbIcon } from "@/components/icons/usb";
import { UserIcon } from "@/components/icons/user";
import { UserCheckIcon } from "@/components/icons/user-check";
import { UserHeartIcon } from "@/components/icons/user-heart";
import { UserMinusIcon } from "@/components/icons/user-minus";
import { UserPlusIcon } from "@/components/icons/user-plus";
import { UserSearchIcon } from "@/components/icons/user-search";
import { UserXIcon } from "@/components/icons/user-x";
import { UsersIcon } from "@/components/icons/users";
import { UtensilsIcon } from "@/components/icons/utensils";
import { VariableIcon } from "@/components/icons/variable";
import { VaultIcon } from "@/components/icons/vault";
import { VideoIcon } from "@/components/icons/video";
import { VideoOffIcon } from "@/components/icons/video-off";
import { VirusIcon } from "@/components/icons/virus";
import { VoicemailIcon } from "@/components/icons/voicemail";
import { VolcanoIcon } from "@/components/icons/volcano";
import { VolleyballIcon } from "@/components/icons/volleyball";
import { VolumeIcon } from "@/components/icons/volume";
import { VolumeOffIcon } from "@/components/icons/volume-off";
import { VrHeadsetIcon } from "@/components/icons/vr-headset";
import { WalletIcon } from "@/components/icons/wallet";
import { WandIcon } from "@/components/icons/wand";
import { WarehouseIcon } from "@/components/icons/warehouse";
import { WashingMachineIcon } from "@/components/icons/washing-machine";
import { WatchIcon } from "@/components/icons/watch";
import { WavesIcon } from "@/components/icons/waves";
import { WebcamIcon } from "@/components/icons/webcam";
import { WebhookIcon } from "@/components/icons/webhook";
import { WheatIcon } from "@/components/icons/wheat";
import { WheelchairIcon } from "@/components/icons/wheelchair";
import { WhistleIcon } from "@/components/icons/whistle";
import { WifiIcon } from "@/components/icons/wifi";
import { WifiOffIcon } from "@/components/icons/wifi-off";
import { WindIcon } from "@/components/icons/wind";
import { WindowIcon } from "@/components/icons/window";
import { WineIcon } from "@/components/icons/wine";
import { WinkIcon } from "@/components/icons/wink";
import { WorkflowIcon } from "@/components/icons/workflow";
import { WrenchIcon } from "@/components/icons/wrench";
import { XIcon } from "@/components/icons/x";
import { ZapIcon } from "@/components/icons/zap";
import { ZoomInIcon } from "@/components/icons/zoom-in";
import { ZoomOutIcon } from "@/components/icons/zoom-out";
import type { IconProps } from "@/components/icons/icon";
import type { IconName } from "@/lib/icons";

export const DRAWINGS: Record<IconName, ComponentType<IconProps>> = {
  abacus: AbacusIcon,
  activity: ActivityIcon,
  "air-conditioner": AirConditionerIcon,
  "alarm-clock": AlarmClockIcon,
  "align-center": AlignCenterIcon,
  "align-justify": AlignJustifyIcon,
  "align-left": AlignLeftIcon,
  "align-right": AlignRightIcon,
  ambulance: AmbulanceIcon,
  "american-football": AmericanFootballIcon,
  ampersand: AmpersandIcon,
  anchor: AnchorIcon,
  aperture: ApertureIcon,
  "app-window": AppWindowIcon,
  apple: AppleIcon,
  archive: ArchiveIcon,
  "area-chart": AreaChartIcon,
  armchair: ArmchairIcon,
  "arrow-down": ArrowDownIcon,
  "arrow-down-left": ArrowDownLeftIcon,
  "arrow-down-right": ArrowDownRightIcon,
  "arrow-down-to-line": ArrowDownToLineIcon,
  "arrow-left": ArrowLeftIcon,
  "arrow-left-right": ArrowLeftRightIcon,
  "arrow-left-to-line": ArrowLeftToLineIcon,
  "arrow-right": ArrowRightIcon,
  "arrow-right-to-line": ArrowRightToLineIcon,
  "arrow-up": ArrowUpIcon,
  "arrow-up-down": ArrowUpDownIcon,
  "arrow-up-left": ArrowUpLeftIcon,
  "arrow-up-right": ArrowUpRightIcon,
  "arrow-up-to-line": ArrowUpToLineIcon,
  asterisk: AsteriskIcon,
  "at-sign": AtSignIcon,
  atom: AtomIcon,
  "audio-lines": AudioLinesIcon,
  award: AwardIcon,
  axe: AxeIcon,
  baby: BabyIcon,
  backpack: BackpackIcon,
  "badge-check": BadgeCheckIcon,
  "badge-percent": BadgePercentIcon,
  ban: BanIcon,
  banana: BananaIcon,
  bandage: BandageIcon,
  banknote: BanknoteIcon,
  "bar-chart": BarChartIcon,
  barcode: BarcodeIcon,
  barrier: BarrierIcon,
  baseball: BaseballIcon,
  basket: BasketIcon,
  basketball: BasketballIcon,
  "bathroom-scale": BathroomScaleIcon,
  bathtub: BathtubIcon,
  battery: BatteryIcon,
  "battery-charging": BatteryChargingIcon,
  "battery-full": BatteryFullIcon,
  "battery-low": BatteryLowIcon,
  "battery-medium": BatteryMediumIcon,
  beach: BeachIcon,
  bed: BedIcon,
  beer: BeerIcon,
  bell: BellIcon,
  "bell-off": BellOffIcon,
  "bell-ring": BellRingIcon,
  bike: BikeIcon,
  binary: BinaryIcon,
  bird: BirdIcon,
  blocks: BlocksIcon,
  bluetooth: BluetoothIcon,
  bold: BoldIcon,
  bone: BoneIcon,
  book: BookIcon,
  "book-open": BookOpenIcon,
  bookmark: BookmarkIcon,
  "bookmark-check": BookmarkCheckIcon,
  "bookmark-plus": BookmarkPlusIcon,
  bot: BotIcon,
  bottle: BottleIcon,
  bowling: BowlingIcon,
  box: BoxIcon,
  braces: BracesIcon,
  brackets: BracketsIcon,
  brain: BrainIcon,
  bread: BreadIcon,
  bridge: BridgeIcon,
  briefcase: BriefcaseIcon,
  broom: BroomIcon,
  brush: BrushIcon,
  bucket: BucketIcon,
  bug: BugIcon,
  building: BuildingIcon,
  burger: BurgerIcon,
  bus: BusIcon,
  butterfly: ButterflyIcon,
  cactus: CactusIcon,
  cake: CakeIcon,
  "cake-slice": CakeSliceIcon,
  calculator: CalculatorIcon,
  calendar: CalendarIcon,
  "calendar-check": CalendarCheckIcon,
  "calendar-clock": CalendarClockIcon,
  "calendar-days": CalendarDaysIcon,
  "calendar-heart": CalendarHeartIcon,
  "calendar-minus": CalendarMinusIcon,
  "calendar-plus": CalendarPlusIcon,
  "calendar-x": CalendarXIcon,
  camera: CameraIcon,
  "camera-off": CameraOffIcon,
  campfire: CampfireIcon,
  candle: CandleIcon,
  "candlestick-chart": CandlestickChartIcon,
  candy: CandyIcon,
  captions: CaptionsIcon,
  car: CarIcon,
  carrot: CarrotIcon,
  cast: CastIcon,
  castle: CastleIcon,
  cat: CatIcon,
  "ceiling-lamp": CeilingLampIcon,
  certificate: CertificateIcon,
  check: CheckIcon,
  "check-check": CheckCheckIcon,
  cheese: CheeseIcon,
  "chef-hat": ChefHatIcon,
  cherry: CherryIcon,
  "chess-pawn": ChessPawnIcon,
  "chess-rook": ChessRookIcon,
  "chevron-down": ChevronDownIcon,
  "chevron-left": ChevronLeftIcon,
  "chevron-right": ChevronRightIcon,
  "chevron-up": ChevronUpIcon,
  "chevrons-down": ChevronsDownIcon,
  "chevrons-left": ChevronsLeftIcon,
  "chevrons-right": ChevronsRightIcon,
  "chevrons-up": ChevronsUpIcon,
  "chevrons-up-down": ChevronsUpDownIcon,
  church: ChurchIcon,
  circle: CircleIcon,
  "circle-alert": CircleAlertIcon,
  "circle-arrow-down": CircleArrowDownIcon,
  "circle-arrow-left": CircleArrowLeftIcon,
  "circle-arrow-right": CircleArrowRightIcon,
  "circle-arrow-up": CircleArrowUpIcon,
  "circle-check": CircleCheckIcon,
  "circle-dashed": CircleDashedIcon,
  "circle-dollar": CircleDollarIcon,
  "circle-dot": CircleDotIcon,
  "circle-euro": CircleEuroIcon,
  "circle-help": CircleHelpIcon,
  "circle-minus": CircleMinusIcon,
  "circle-pause": CirclePauseIcon,
  "circle-play": CirclePlayIcon,
  "circle-plus": CirclePlusIcon,
  "circle-pound": CirclePoundIcon,
  "circle-stop": CircleStopIcon,
  "circle-user": CircleUserIcon,
  "circle-x": CircleXIcon,
  "circle-yen": CircleYenIcon,
  citrus: CitrusIcon,
  city: CityIcon,
  clapperboard: ClapperboardIcon,
  clipboard: ClipboardIcon,
  "clipboard-check": ClipboardCheckIcon,
  "clipboard-list": ClipboardListIcon,
  clock: ClockIcon,
  "clock-alert": ClockAlertIcon,
  "clock-plus": ClockPlusIcon,
  cloud: CloudIcon,
  "cloud-alert": CloudAlertIcon,
  "cloud-check": CloudCheckIcon,
  "cloud-download": CloudDownloadIcon,
  "cloud-fog": CloudFogIcon,
  "cloud-lightning": CloudLightningIcon,
  "cloud-moon": CloudMoonIcon,
  "cloud-off": CloudOffIcon,
  "cloud-rain": CloudRainIcon,
  "cloud-snow": CloudSnowIcon,
  "cloud-sun": CloudSunIcon,
  "cloud-upload": CloudUploadIcon,
  "cloud-x": CloudXIcon,
  clover: CloverIcon,
  club: ClubIcon,
  code: CodeIcon,
  coffee: CoffeeIcon,
  "coffee-to-go": CoffeeToGoIcon,
  coins: CoinsIcon,
  columns: ColumnsIcon,
  command: CommandIcon,
  compass: CompassIcon,
  contact: ContactIcon,
  container: ContainerIcon,
  cookie: CookieIcon,
  "cooking-pot": CookingPotIcon,
  copy: CopyIcon,
  "corner-down-left": CornerDownLeftIcon,
  "corner-down-right": CornerDownRightIcon,
  "corner-up-left": CornerUpLeftIcon,
  "corner-up-right": CornerUpRightIcon,
  cpu: CpuIcon,
  crane: CraneIcon,
  "credit-card": CreditCardIcon,
  crop: CropIcon,
  crosshair: CrosshairIcon,
  crown: CrownIcon,
  cursor: CursorIcon,
  "cursor-click": CursorClickIcon,
  database: DatabaseIcon,
  desk: DeskIcon,
  diamond: DiamondIcon,
  dice: DiceIcon,
  disc: DiscIcon,
  divide: DivideIcon,
  dna: DnaIcon,
  dog: DogIcon,
  "dollar-sign": DollarSignIcon,
  donut: DonutIcon,
  "donut-chart": DonutChartIcon,
  door: DoorIcon,
  "door-open": DoorOpenIcon,
  download: DownloadIcon,
  droplet: DropletIcon,
  droplets: DropletsIcon,
  drumstick: DrumstickIcon,
  dumbbell: DumbbellIcon,
  ear: EarIcon,
  egg: EggIcon,
  elevator: ElevatorIcon,
  equal: EqualIcon,
  eraser: EraserIcon,
  "ev-charger": EvChargerIcon,
  expand: ExpandIcon,
  eye: EyeIcon,
  "eye-off": EyeOffIcon,
  "face-mask": FaceMaskIcon,
  factory: FactoryIcon,
  fan: FanIcon,
  "fast-forward": FastForwardIcon,
  faucet: FaucetIcon,
  feather: FeatherIcon,
  fence: FenceIcon,
  file: FileIcon,
  "file-chart": FileChartIcon,
  "file-check": FileCheckIcon,
  "file-code": FileCodeIcon,
  "file-down": FileDownIcon,
  "file-heart": FileHeartIcon,
  "file-lock": FileLockIcon,
  "file-minus": FileMinusIcon,
  "file-plus": FilePlusIcon,
  "file-question": FileQuestionIcon,
  "file-search": FileSearchIcon,
  "file-text": FileTextIcon,
  "file-up": FileUpIcon,
  "file-user": FileUserIcon,
  "file-x": FileXIcon,
  files: FilesIcon,
  film: FilmIcon,
  filter: FilterIcon,
  fingerprint: FingerprintIcon,
  "fire-extinguisher": FireExtinguisherIcon,
  "first-aid-kit": FirstAidKitIcon,
  fish: FishIcon,
  flag: FlagIcon,
  flame: FlameIcon,
  flashlight: FlashlightIcon,
  flask: FlaskIcon,
  "flask-round": FlaskRoundIcon,
  flower: FlowerIcon,
  folder: FolderIcon,
  "folder-check": FolderCheckIcon,
  "folder-down": FolderDownIcon,
  "folder-heart": FolderHeartIcon,
  "folder-lock": FolderLockIcon,
  "folder-minus": FolderMinusIcon,
  "folder-open": FolderOpenIcon,
  "folder-plus": FolderPlusIcon,
  "folder-up": FolderUpIcon,
  "folder-x": FolderXIcon,
  folders: FoldersIcon,
  footprints: FootprintsIcon,
  forklift: ForkliftIcon,
  forward: ForwardIcon,
  frame: FrameIcon,
  "fried-egg": FriedEggIcon,
  fries: FriesIcon,
  frown: FrownIcon,
  fuel: FuelIcon,
  function: FunctionIcon,
  funnel: FunnelIcon,
  gamepad: GamepadIcon,
  "gantt-chart": GanttChartIcon,
  gauge: GaugeIcon,
  gavel: GavelIcon,
  gem: GemIcon,
  ghost: GhostIcon,
  gift: GiftIcon,
  "git-branch": GitBranchIcon,
  "git-commit": GitCommitIcon,
  "git-fork": GitForkIcon,
  "git-merge": GitMergeIcon,
  "git-pull-request": GitPullRequestIcon,
  glasses: GlassesIcon,
  globe: GlobeIcon,
  golf: GolfIcon,
  "graduation-cap": GraduationCapIcon,
  grape: GrapeIcon,
  grid: GridIcon,
  "grip-vertical": GripVerticalIcon,
  guitar: GuitarIcon,
  hammer: HammerIcon,
  "hand-coins": HandCoinsIcon,
  handshake: HandshakeIcon,
  hanger: HangerIcon,
  "hard-drive": HardDriveIcon,
  "hard-hat": HardHatIcon,
  hash: HashIcon,
  heading: HeadingIcon,
  headphones: HeadphonesIcon,
  heart: HeartIcon,
  "heart-off": HeartOffIcon,
  "heart-pulse": HeartPulseIcon,
  helicopter: HelicopterIcon,
  hexagon: HexagonIcon,
  highlighter: HighlighterIcon,
  history: HistoryIcon,
  home: HomeIcon,
  hospital: HospitalIcon,
  "hot-air-balloon": HotAirBalloonIcon,
  hourglass: HourglassIcon,
  "ice-cream": IceCreamIcon,
  "id-card": IdCardIcon,
  image: ImageIcon,
  "image-plus": ImagePlusIcon,
  images: ImagesIcon,
  inbox: InboxIcon,
  indent: IndentIcon,
  infinity: InfinityIcon,
  info: InfoIcon,
  iron: IronIcon,
  italic: ItalicIcon,
  joystick: JoystickIcon,
  kanban: KanbanIcon,
  kettle: KettleIcon,
  key: KeyIcon,
  keyboard: KeyboardIcon,
  kite: KiteIcon,
  ladder: LadderIcon,
  lamp: LampIcon,
  landmark: LandmarkIcon,
  languages: LanguagesIcon,
  laptop: LaptopIcon,
  lasso: LassoIcon,
  laugh: LaughIcon,
  layers: LayersIcon,
  layout: LayoutIcon,
  leaf: LeafIcon,
  library: LibraryIcon,
  lifebuoy: LifebuoyIcon,
  lightbulb: LightbulbIcon,
  lighthouse: LighthouseIcon,
  "line-chart": LineChartIcon,
  link: LinkIcon,
  "link-off": LinkOffIcon,
  list: ListIcon,
  "list-checks": ListChecksIcon,
  "list-ordered": ListOrderedIcon,
  loader: LoaderIcon,
  locate: LocateIcon,
  lock: LockIcon,
  "lock-open": LockOpenIcon,
  "log-in": LogInIcon,
  "log-out": LogOutIcon,
  lollipop: LollipopIcon,
  luggage: LuggageIcon,
  lungs: LungsIcon,
  magnet: MagnetIcon,
  mail: MailIcon,
  "mail-check": MailCheckIcon,
  "mail-open": MailOpenIcon,
  "mail-plus": MailPlusIcon,
  map: MapIcon,
  "map-pin": MapPinIcon,
  "map-pin-check": MapPinCheckIcon,
  "map-pin-plus": MapPinPlusIcon,
  "map-pin-x": MapPinXIcon,
  martini: MartiniIcon,
  maximize: MaximizeIcon,
  medal: MedalIcon,
  megaphone: MegaphoneIcon,
  meh: MehIcon,
  menu: MenuIcon,
  merge: MergeIcon,
  message: MessageIcon,
  "message-check": MessageCheckIcon,
  "message-heart": MessageHeartIcon,
  "message-plus": MessagePlusIcon,
  "message-question": MessageQuestionIcon,
  "message-text": MessageTextIcon,
  messages: MessagesIcon,
  mic: MicIcon,
  "mic-off": MicOffIcon,
  microscope: MicroscopeIcon,
  microwave: MicrowaveIcon,
  milk: MilkIcon,
  minimize: MinimizeIcon,
  minus: MinusIcon,
  mirror: MirrorIcon,
  monitor: MonitorIcon,
  "monitor-smartphone": MonitorSmartphoneIcon,
  moon: MoonIcon,
  more: MoreIcon,
  mosque: MosqueIcon,
  mountain: MountainIcon,
  mouse: MouseIcon,
  move: MoveIcon,
  mushroom: MushroomIcon,
  music: MusicIcon,
  navigation: NavigationIcon,
  network: NetworkIcon,
  noodles: NoodlesIcon,
  note: NoteIcon,
  notebook: NotebookIcon,
  nut: NutIcon,
  octagon: OctagonIcon,
  outdent: OutdentIcon,
  oven: OvenIcon,
  package: PackageIcon,
  "package-check": PackageCheckIcon,
  "package-open": PackageOpenIcon,
  "paint-bucket": PaintBucketIcon,
  "paint-roller": PaintRollerIcon,
  palette: PaletteIcon,
  "palm-tree": PalmTreeIcon,
  "panel-bottom": PanelBottomIcon,
  "panel-left": PanelLeftIcon,
  "panel-right": PanelRightIcon,
  "panel-top": PanelTopIcon,
  paperclip: PaperclipIcon,
  parachute: ParachuteIcon,
  parking: ParkingIcon,
  "party-popper": PartyPopperIcon,
  passport: PassportIcon,
  pause: PauseIcon,
  paw: PawIcon,
  "pen-tool": PenToolIcon,
  pencil: PencilIcon,
  pentagon: PentagonIcon,
  percent: PercentIcon,
  phone: PhoneIcon,
  "phone-incoming": PhoneIncomingIcon,
  "phone-off": PhoneOffIcon,
  "phone-outgoing": PhoneOutgoingIcon,
  pi: PiIcon,
  piano: PianoIcon,
  pickaxe: PickaxeIcon,
  "picture-in-picture": PictureInPictureIcon,
  "pie-chart": PieChartIcon,
  "piggy-bank": PiggyBankIcon,
  pilcrow: PilcrowIcon,
  pill: PillIcon,
  "pill-bottle": PillBottleIcon,
  pills: PillsIcon,
  pin: PinIcon,
  "ping-pong": PingPongIcon,
  pipette: PipetteIcon,
  pizza: PizzaIcon,
  plane: PlaneIcon,
  "plane-landing": PlaneLandingIcon,
  "plane-takeoff": PlaneTakeoffIcon,
  planet: PlanetIcon,
  plant: PlantIcon,
  play: PlayIcon,
  "playing-cards": PlayingCardsIcon,
  plug: PlugIcon,
  plus: PlusIcon,
  podcast: PodcastIcon,
  podium: PodiumIcon,
  popcorn: PopcornIcon,
  popsicle: PopsicleIcon,
  power: PowerIcon,
  presentation: PresentationIcon,
  printer: PrinterIcon,
  puzzle: PuzzleIcon,
  "qr-code": QrCodeIcon,
  quote: QuoteIcon,
  rabbit: RabbitIcon,
  radio: RadioIcon,
  rainbow: RainbowIcon,
  receipt: ReceiptIcon,
  recycle: RecycleIcon,
  redo: RedoIcon,
  "refresh-cw": RefreshCwIcon,
  refrigerator: RefrigeratorIcon,
  regex: RegexIcon,
  repeat: RepeatIcon,
  "repeat-one": RepeatOneIcon,
  reply: ReplyIcon,
  "reply-all": ReplyAllIcon,
  rewind: RewindIcon,
  road: RoadIcon,
  rocket: RocketIcon,
  "rotate-ccw": RotateCcwIcon,
  "rotate-cw": RotateCwIcon,
  route: RouteIcon,
  router: RouterIcon,
  rows: RowsIcon,
  ruler: RulerIcon,
  sailboat: SailboatIcon,
  salad: SaladIcon,
  satellite: SatelliteIcon,
  "satellite-dish": SatelliteDishIcon,
  saucepan: SaucepanIcon,
  save: SaveIcon,
  saw: SawIcon,
  scale: ScaleIcon,
  scan: ScanIcon,
  "scan-face": ScanFaceIcon,
  "scatter-chart": ScatterChartIcon,
  school: SchoolIcon,
  scissors: ScissorsIcon,
  scooter: ScooterIcon,
  screw: ScrewIcon,
  screwdriver: ScrewdriverIcon,
  search: SearchIcon,
  send: SendIcon,
  server: ServerIcon,
  "service-bell": ServiceBellIcon,
  "set-square": SetSquareIcon,
  settings: SettingsIcon,
  shapes: ShapesIcon,
  share: ShareIcon,
  shield: ShieldIcon,
  "shield-alert": ShieldAlertIcon,
  "shield-off": ShieldOffIcon,
  "shield-plus": ShieldPlusIcon,
  "shield-user": ShieldUserIcon,
  ship: ShipIcon,
  shirt: ShirtIcon,
  "shopping-bag": ShoppingBagIcon,
  "shopping-cart": ShoppingCartIcon,
  shovel: ShovelIcon,
  shower: ShowerIcon,
  shrink: ShrinkIcon,
  shuffle: ShuffleIcon,
  sigma: SigmaIcon,
  signal: SignalIcon,
  signpost: SignpostIcon,
  "sim-card": SimCardIcon,
  siren: SirenIcon,
  skateboard: SkateboardIcon,
  "skip-back": SkipBackIcon,
  "skip-forward": SkipForwardIcon,
  sliders: SlidersIcon,
  smartphone: SmartphoneIcon,
  smile: SmileIcon,
  snail: SnailIcon,
  snowflake: SnowflakeIcon,
  "soccer-ball": SoccerBallIcon,
  soda: SodaIcon,
  sofa: SofaIcon,
  "sort-ascending": SortAscendingIcon,
  "sort-descending": SortDescendingIcon,
  soup: SoupIcon,
  spade: SpadeIcon,
  sparkles: SparklesIcon,
  speaker: SpeakerIcon,
  "spell-check": SpellCheckIcon,
  split: SplitIcon,
  "split-view": SplitViewIcon,
  sprout: SproutIcon,
  square: SquareIcon,
  "square-check": SquareCheckIcon,
  "square-code": SquareCodeIcon,
  "square-minus": SquareMinusIcon,
  "square-pen": SquarePenIcon,
  "square-plus": SquarePlusIcon,
  "square-x": SquareXIcon,
  stairs: StairsIcon,
  star: StarIcon,
  "star-off": StarOffIcon,
  steak: SteakIcon,
  "steering-wheel": SteeringWheelIcon,
  stethoscope: StethoscopeIcon,
  store: StoreIcon,
  strawberry: StrawberryIcon,
  strikethrough: StrikethroughIcon,
  subscript: SubscriptIcon,
  sun: SunIcon,
  sunrise: SunriseIcon,
  sunset: SunsetIcon,
  superscript: SuperscriptIcon,
  sushi: SushiIcon,
  "swatch-book": SwatchBookIcon,
  swimming: SwimmingIcon,
  sword: SwordIcon,
  syringe: SyringeIcon,
  table: TableIcon,
  tablet: TabletIcon,
  taco: TacoIcon,
  tag: TagIcon,
  "tape-measure": TapeMeasureIcon,
  target: TargetIcon,
  taxi: TaxiIcon,
  telescope: TelescopeIcon,
  tennis: TennisIcon,
  tent: TentIcon,
  terminal: TerminalIcon,
  "test-tube": TestTubeIcon,
  "text-cursor": TextCursorIcon,
  "text-size": TextSizeIcon,
  theater: TheaterIcon,
  thermometer: ThermometerIcon,
  "thumbs-down": ThumbsDownIcon,
  "thumbs-up": ThumbsUpIcon,
  ticket: TicketIcon,
  timer: TimerIcon,
  toilet: ToiletIcon,
  toolbox: ToolboxIcon,
  tooth: ToothIcon,
  toothbrush: ToothbrushIcon,
  tornado: TornadoIcon,
  tractor: TractorIcon,
  "traffic-cone": TrafficConeIcon,
  "traffic-light": TrafficLightIcon,
  train: TrainIcon,
  trash: TrashIcon,
  tree: TreeIcon,
  "tree-pine": TreePineIcon,
  "trending-down": TrendingDownIcon,
  "trending-up": TrendingUpIcon,
  triangle: TriangleIcon,
  "triangle-alert": TriangleAlertIcon,
  trophy: TrophyIcon,
  truck: TruckIcon,
  tulip: TulipIcon,
  tv: TvIcon,
  type: TypeIcon,
  umbrella: UmbrellaIcon,
  underline: UnderlineIcon,
  undo: UndoIcon,
  upload: UploadIcon,
  usb: UsbIcon,
  user: UserIcon,
  "user-check": UserCheckIcon,
  "user-heart": UserHeartIcon,
  "user-minus": UserMinusIcon,
  "user-plus": UserPlusIcon,
  "user-search": UserSearchIcon,
  "user-x": UserXIcon,
  users: UsersIcon,
  utensils: UtensilsIcon,
  variable: VariableIcon,
  vault: VaultIcon,
  video: VideoIcon,
  "video-off": VideoOffIcon,
  virus: VirusIcon,
  voicemail: VoicemailIcon,
  volcano: VolcanoIcon,
  volleyball: VolleyballIcon,
  volume: VolumeIcon,
  "volume-off": VolumeOffIcon,
  "vr-headset": VrHeadsetIcon,
  wallet: WalletIcon,
  wand: WandIcon,
  warehouse: WarehouseIcon,
  "washing-machine": WashingMachineIcon,
  watch: WatchIcon,
  waves: WavesIcon,
  webcam: WebcamIcon,
  webhook: WebhookIcon,
  wheat: WheatIcon,
  wheelchair: WheelchairIcon,
  whistle: WhistleIcon,
  wifi: WifiIcon,
  "wifi-off": WifiOffIcon,
  wind: WindIcon,
  window: WindowIcon,
  wine: WineIcon,
  wink: WinkIcon,
  workflow: WorkflowIcon,
  wrench: WrenchIcon,
  x: XIcon,
  zap: ZapIcon,
  "zoom-in": ZoomInIcon,
  "zoom-out": ZoomOutIcon,
};
