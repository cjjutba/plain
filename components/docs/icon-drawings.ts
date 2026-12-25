/* Each icon's drawing by name, for the library page. A new icon gets a line here and in lib/icons.ts. */
import type { ComponentType } from "react";

import { AbTestIcon } from "@/components/icons/ab-test";
import { AbacusIcon } from "@/components/icons/abacus";
import { ActivityIcon } from "@/components/icons/activity";
import { AdIcon } from "@/components/icons/ad";
import { AirConditionerIcon } from "@/components/icons/air-conditioner";
import { AirportIcon } from "@/components/icons/airport";
import { AlarmClockIcon } from "@/components/icons/alarm-clock";
import { AlarmPanelIcon } from "@/components/icons/alarm-panel";
import { AlienIcon } from "@/components/icons/alien";
import { AlignBottomIcon } from "@/components/icons/align-bottom";
import { AlignCenterIcon } from "@/components/icons/align-center";
import { AlignJustifyIcon } from "@/components/icons/align-justify";
import { AlignLeftIcon } from "@/components/icons/align-left";
import { AlignMiddleIcon } from "@/components/icons/align-middle";
import { AlignObjectsBottomIcon } from "@/components/icons/align-objects-bottom";
import { AlignObjectsCenterIcon } from "@/components/icons/align-objects-center";
import { AlignObjectsLeftIcon } from "@/components/icons/align-objects-left";
import { AlignObjectsMiddleIcon } from "@/components/icons/align-objects-middle";
import { AlignObjectsRightIcon } from "@/components/icons/align-objects-right";
import { AlignObjectsTopIcon } from "@/components/icons/align-objects-top";
import { AlignRightIcon } from "@/components/icons/align-right";
import { AlignTopIcon } from "@/components/icons/align-top";
import { AlphabetIcon } from "@/components/icons/alphabet";
import { AmbulanceIcon } from "@/components/icons/ambulance";
import { AmericanFootballIcon } from "@/components/icons/american-football";
import { AmpersandIcon } from "@/components/icons/ampersand";
import { AmplifierIcon } from "@/components/icons/amplifier";
import { AnchorIcon } from "@/components/icons/anchor";
import { AngryIcon } from "@/components/icons/angry";
import { AntIcon } from "@/components/icons/ant";
import { ApartmentIcon } from "@/components/icons/apartment";
import { ApertureIcon } from "@/components/icons/aperture";
import { ApiIcon } from "@/components/icons/api";
import { AppWindowIcon } from "@/components/icons/app-window";
import { AppleIcon } from "@/components/icons/apple";
import { ArcadeIcon } from "@/components/icons/arcade";
import { ArchiveIcon } from "@/components/icons/archive";
import { AreaChartIcon } from "@/components/icons/area-chart";
import { ArmchairIcon } from "@/components/icons/armchair";
import { ArrayIcon } from "@/components/icons/array";
import { ArrowBigDownIcon } from "@/components/icons/arrow-big-down";
import { ArrowBigLeftIcon } from "@/components/icons/arrow-big-left";
import { ArrowBigRightIcon } from "@/components/icons/arrow-big-right";
import { ArrowBigUpIcon } from "@/components/icons/arrow-big-up";
import { ArrowBounceIcon } from "@/components/icons/arrow-bounce";
import { ArrowDownIcon } from "@/components/icons/arrow-down";
import { ArrowDownLeftIcon } from "@/components/icons/arrow-down-left";
import { ArrowDownRightIcon } from "@/components/icons/arrow-down-right";
import { ArrowDownToLineIcon } from "@/components/icons/arrow-down-to-line";
import { ArrowLeftIcon } from "@/components/icons/arrow-left";
import { ArrowLeftRightIcon } from "@/components/icons/arrow-left-right";
import { ArrowLeftToLineIcon } from "@/components/icons/arrow-left-to-line";
import { ArrowLoopIcon } from "@/components/icons/arrow-loop";
import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { ArrowRightToLineIcon } from "@/components/icons/arrow-right-to-line";
import { ArrowUpIcon } from "@/components/icons/arrow-up";
import { ArrowUpDownIcon } from "@/components/icons/arrow-up-down";
import { ArrowUpLeftIcon } from "@/components/icons/arrow-up-left";
import { ArrowUpRightIcon } from "@/components/icons/arrow-up-right";
import { ArrowUpToLineIcon } from "@/components/icons/arrow-up-to-line";
import { ArrowZigzagIcon } from "@/components/icons/arrow-zigzag";
import { ArtboardIcon } from "@/components/icons/artboard";
import { AspectRatioIcon } from "@/components/icons/aspect-ratio";
import { AsteriskIcon } from "@/components/icons/asterisk";
import { AstronautIcon } from "@/components/icons/astronaut";
import { AtSignIcon } from "@/components/icons/at-sign";
import { AtmIcon } from "@/components/icons/atm";
import { AtomIcon } from "@/components/icons/atom";
import { AudienceIcon } from "@/components/icons/audience";
import { AudioLinesIcon } from "@/components/icons/audio-lines";
import { AvocadoIcon } from "@/components/icons/avocado";
import { AwardIcon } from "@/components/icons/award";
import { AxeIcon } from "@/components/icons/axe";
import { BabyIcon } from "@/components/icons/baby";
import { BabyBottleIcon } from "@/components/icons/baby-bottle";
import { BackpackIcon } from "@/components/icons/backpack";
import { BacteriaIcon } from "@/components/icons/bacteria";
import { BadgeAlertIcon } from "@/components/icons/badge-alert";
import { BadgeCheckIcon } from "@/components/icons/badge-check";
import { BadgeInfoIcon } from "@/components/icons/badge-info";
import { BadgePercentIcon } from "@/components/icons/badge-percent";
import { BadgePlusIcon } from "@/components/icons/badge-plus";
import { BadgeQuestionIcon } from "@/components/icons/badge-question";
import { BadgeStarIcon } from "@/components/icons/badge-star";
import { BadgeXIcon } from "@/components/icons/badge-x";
import { BadmintonIcon } from "@/components/icons/badminton";
import { BagCheckIcon } from "@/components/icons/bag-check";
import { BagHeartIcon } from "@/components/icons/bag-heart";
import { BagPlusIcon } from "@/components/icons/bag-plus";
import { BalloonIcon } from "@/components/icons/balloon";
import { BallotBoxIcon } from "@/components/icons/ballot-box";
import { BanIcon } from "@/components/icons/ban";
import { BananaIcon } from "@/components/icons/banana";
import { BandageIcon } from "@/components/icons/bandage";
import { BanknoteIcon } from "@/components/icons/banknote";
import { BanknoteDownIcon } from "@/components/icons/banknote-down";
import { BanknoteUpIcon } from "@/components/icons/banknote-up";
import { BarChartIcon } from "@/components/icons/bar-chart";
import { BarChartGrowthIcon } from "@/components/icons/bar-chart-growth";
import { BarChartHorizontalIcon } from "@/components/icons/bar-chart-horizontal";
import { BarChartStackedIcon } from "@/components/icons/bar-chart-stacked";
import { BarcodeIcon } from "@/components/icons/barcode";
import { BarrierIcon } from "@/components/icons/barrier";
import { BaseballIcon } from "@/components/icons/baseball";
import { BaseballBatIcon } from "@/components/icons/baseball-bat";
import { BasketIcon } from "@/components/icons/basket";
import { BasketballIcon } from "@/components/icons/basketball";
import { BasketballHoopIcon } from "@/components/icons/basketball-hoop";
import { BatIcon } from "@/components/icons/bat";
import { BatAnimalIcon } from "@/components/icons/bat-animal";
import { BathroomScaleIcon } from "@/components/icons/bathroom-scale";
import { BathtubIcon } from "@/components/icons/bathtub";
import { BatteryIcon } from "@/components/icons/battery";
import { BatteryAlertIcon } from "@/components/icons/battery-alert";
import { BatteryCellIcon } from "@/components/icons/battery-cell";
import { BatteryChargingIcon } from "@/components/icons/battery-charging";
import { BatteryFullIcon } from "@/components/icons/battery-full";
import { BatteryLowIcon } from "@/components/icons/battery-low";
import { BatteryMediumIcon } from "@/components/icons/battery-medium";
import { BatteryPlusIcon } from "@/components/icons/battery-plus";
import { BeachIcon } from "@/components/icons/beach";
import { BeakerIcon } from "@/components/icons/beaker";
import { BeanieIcon } from "@/components/icons/beanie";
import { BearIcon } from "@/components/icons/bear";
import { BedIcon } from "@/components/icons/bed";
import { BeeIcon } from "@/components/icons/bee";
import { BeerIcon } from "@/components/icons/beer";
import { BellIcon } from "@/components/icons/bell";
import { BellCheckIcon } from "@/components/icons/bell-check";
import { BellCurveIcon } from "@/components/icons/bell-curve";
import { BellOffIcon } from "@/components/icons/bell-off";
import { BellPepperIcon } from "@/components/icons/bell-pepper";
import { BellPlusIcon } from "@/components/icons/bell-plus";
import { BellRingIcon } from "@/components/icons/bell-ring";
import { BellSnoozeIcon } from "@/components/icons/bell-snooze";
import { BeltIcon } from "@/components/icons/belt";
import { BenchIcon } from "@/components/icons/bench";
import { BentoIcon } from "@/components/icons/bento";
import { BezierIcon } from "@/components/icons/bezier";
import { BikeIcon } from "@/components/icons/bike";
import { BillboardIcon } from "@/components/icons/billboard";
import { BilliardsIcon } from "@/components/icons/billiards";
import { BinaryIcon } from "@/components/icons/binary";
import { BinderIcon } from "@/components/icons/binder";
import { BinocularsIcon } from "@/components/icons/binoculars";
import { BirdIcon } from "@/components/icons/bird";
import { BirdhouseIcon } from "@/components/icons/birdhouse";
import { BitcoinIcon } from "@/components/icons/bitcoin";
import { BlackBeltIcon } from "@/components/icons/black-belt";
import { BlackHoleIcon } from "@/components/icons/black-hole";
import { BlackboardIcon } from "@/components/icons/blackboard";
import { BlendIcon } from "@/components/icons/blend";
import { BlenderIcon } from "@/components/icons/blender";
import { BlocksIcon } from "@/components/icons/blocks";
import { BloodBagIcon } from "@/components/icons/blood-bag";
import { BloodPressureIcon } from "@/components/icons/blood-pressure";
import { BlueberryIcon } from "@/components/icons/blueberry";
import { BluetoothIcon } from "@/components/icons/bluetooth";
import { BluetoothConnectedIcon } from "@/components/icons/bluetooth-connected";
import { BluetoothOffIcon } from "@/components/icons/bluetooth-off";
import { BoardingPassIcon } from "@/components/icons/boarding-pass";
import { BoldIcon } from "@/components/icons/bold";
import { BoltToolIcon } from "@/components/icons/bolt-tool";
import { BombIcon } from "@/components/icons/bomb";
import { BoneIcon } from "@/components/icons/bone";
import { BookIcon } from "@/components/icons/book";
import { BookCheckIcon } from "@/components/icons/book-check";
import { BookHeartIcon } from "@/components/icons/book-heart";
import { BookOpenIcon } from "@/components/icons/book-open";
import { BookPlusIcon } from "@/components/icons/book-plus";
import { BookSearchIcon } from "@/components/icons/book-search";
import { BookTextIcon } from "@/components/icons/book-text";
import { BookUserIcon } from "@/components/icons/book-user";
import { BookmarkIcon } from "@/components/icons/bookmark";
import { BookmarkCheckIcon } from "@/components/icons/bookmark-check";
import { BookmarkPlusIcon } from "@/components/icons/bookmark-plus";
import { BookshelfIcon } from "@/components/icons/bookshelf";
import { BoomboxIcon } from "@/components/icons/boombox";
import { BootIcon } from "@/components/icons/boot";
import { BorderAllIcon } from "@/components/icons/border-all";
import { BorderBottomIcon } from "@/components/icons/border-bottom";
import { BorderInnerIcon } from "@/components/icons/border-inner";
import { BorderNoneIcon } from "@/components/icons/border-none";
import { BorderOuterIcon } from "@/components/icons/border-outer";
import { BorderTopIcon } from "@/components/icons/border-top";
import { BotIcon } from "@/components/icons/bot";
import { BotOffIcon } from "@/components/icons/bot-off";
import { BotSparkleIcon } from "@/components/icons/bot-sparkle";
import { BottleIcon } from "@/components/icons/bottle";
import { BottomSheetIcon } from "@/components/icons/bottom-sheet";
import { BowArrowIcon } from "@/components/icons/bow-arrow";
import { BowTieIcon } from "@/components/icons/bow-tie";
import { BowlingIcon } from "@/components/icons/bowling";
import { BoxIcon } from "@/components/icons/box";
import { BoxPlotIcon } from "@/components/icons/box-plot";
import { BoxingGloveIcon } from "@/components/icons/boxing-glove";
import { BracesIcon } from "@/components/icons/braces";
import { BracketsIcon } from "@/components/icons/brackets";
import { BrainIcon } from "@/components/icons/brain";
import { BreadIcon } from "@/components/icons/bread";
import { BreadcrumbIcon } from "@/components/icons/breadcrumb";
import { BreakpointIcon } from "@/components/icons/breakpoint";
import { BrickWallIcon } from "@/components/icons/brick-wall";
import { BridgeIcon } from "@/components/icons/bridge";
import { BriefcaseIcon } from "@/components/icons/briefcase";
import { BriefcaseCheckIcon } from "@/components/icons/briefcase-check";
import { BriefcasePlusIcon } from "@/components/icons/briefcase-plus";
import { BriefcaseSearchIcon } from "@/components/icons/briefcase-search";
import { BringForwardIcon } from "@/components/icons/bring-forward";
import { BroccoliIcon } from "@/components/icons/broccoli";
import { BroomIcon } from "@/components/icons/broom";
import { BrushIcon } from "@/components/icons/brush";
import { BubbleChartIcon } from "@/components/icons/bubble-chart";
import { BubbleTeaIcon } from "@/components/icons/bubble-tea";
import { BucketIcon } from "@/components/icons/bucket";
import { BugIcon } from "@/components/icons/bug";
import { BugOffIcon } from "@/components/icons/bug-off";
import { BugScanIcon } from "@/components/icons/bug-scan";
import { BuildingIcon } from "@/components/icons/building";
import { BunsenBurnerIcon } from "@/components/icons/bunsen-burner";
import { BuntingIcon } from "@/components/icons/bunting";
import { BurgerIcon } from "@/components/icons/burger";
import { BusIcon } from "@/components/icons/bus";
import { ButterflyIcon } from "@/components/icons/butterfly";
import { ButtonIcon } from "@/components/icons/button";
import { ButtonClickIcon } from "@/components/icons/button-click";
import { CabinIcon } from "@/components/icons/cabin";
import { CableIcon } from "@/components/icons/cable";
import { CableCarIcon } from "@/components/icons/cable-car";
import { CactusIcon } from "@/components/icons/cactus";
import { CakeIcon } from "@/components/icons/cake";
import { CakeSliceIcon } from "@/components/icons/cake-slice";
import { CalculatorIcon } from "@/components/icons/calculator";
import { CalendarIcon } from "@/components/icons/calendar";
import { CalendarArrowLeftIcon } from "@/components/icons/calendar-arrow-left";
import { CalendarArrowRightIcon } from "@/components/icons/calendar-arrow-right";
import { CalendarBellIcon } from "@/components/icons/calendar-bell";
import { CalendarCheckIcon } from "@/components/icons/calendar-check";
import { CalendarClockIcon } from "@/components/icons/calendar-clock";
import { CalendarDayIcon } from "@/components/icons/calendar-day";
import { CalendarDaysIcon } from "@/components/icons/calendar-days";
import { CalendarDollarIcon } from "@/components/icons/calendar-dollar";
import { CalendarHeartIcon } from "@/components/icons/calendar-heart";
import { CalendarLockIcon } from "@/components/icons/calendar-lock";
import { CalendarMinusIcon } from "@/components/icons/calendar-minus";
import { CalendarOffIcon } from "@/components/icons/calendar-off";
import { CalendarPenIcon } from "@/components/icons/calendar-pen";
import { CalendarPlusIcon } from "@/components/icons/calendar-plus";
import { CalendarRangeIcon } from "@/components/icons/calendar-range";
import { CalendarSearchIcon } from "@/components/icons/calendar-search";
import { CalendarSparkleIcon } from "@/components/icons/calendar-sparkle";
import { CalendarStackIcon } from "@/components/icons/calendar-stack";
import { CalendarStarIcon } from "@/components/icons/calendar-star";
import { CalendarSyncIcon } from "@/components/icons/calendar-sync";
import { CalendarUserIcon } from "@/components/icons/calendar-user";
import { CalendarWeekIcon } from "@/components/icons/calendar-week";
import { CalendarXIcon } from "@/components/icons/calendar-x";
import { CalloutIcon } from "@/components/icons/callout";
import { CameraIcon } from "@/components/icons/camera";
import { CameraOffIcon } from "@/components/icons/camera-off";
import { CamperVanIcon } from "@/components/icons/camper-van";
import { CampfireIcon } from "@/components/icons/campfire";
import { CandleIcon } from "@/components/icons/candle";
import { CandlestickChartIcon } from "@/components/icons/candlestick-chart";
import { CandyIcon } from "@/components/icons/candy";
import { CandyCaneIcon } from "@/components/icons/candy-cane";
import { CanoeIcon } from "@/components/icons/canoe";
import { CapIcon } from "@/components/icons/cap";
import { CapacitorIcon } from "@/components/icons/capacitor";
import { CaptionsIcon } from "@/components/icons/captions";
import { CarIcon } from "@/components/icons/car";
import { CarBatteryIcon } from "@/components/icons/car-battery";
import { CarKeyIcon } from "@/components/icons/car-key";
import { CarSeatIcon } from "@/components/icons/car-seat";
import { CardCheckIcon } from "@/components/icons/card-check";
import { CardHeartIcon } from "@/components/icons/card-heart";
import { CardPlusIcon } from "@/components/icons/card-plus";
import { CardReaderIcon } from "@/components/icons/card-reader";
import { CardStarIcon } from "@/components/icons/card-star";
import { CardXIcon } from "@/components/icons/card-x";
import { CarouselIcon } from "@/components/icons/carousel";
import { CarrotIcon } from "@/components/icons/carrot";
import { CartCheckIcon } from "@/components/icons/cart-check";
import { CartPlusIcon } from "@/components/icons/cart-plus";
import { CartXIcon } from "@/components/icons/cart-x";
import { CashRegisterIcon } from "@/components/icons/cash-register";
import { CassetteIcon } from "@/components/icons/cassette";
import { CastIcon } from "@/components/icons/cast";
import { CastleIcon } from "@/components/icons/castle";
import { CatIcon } from "@/components/icons/cat";
import { CaterpillarIcon } from "@/components/icons/caterpillar";
import { CctvIcon } from "@/components/icons/cctv";
import { CeilingLampIcon } from "@/components/icons/ceiling-lamp";
import { CellIcon } from "@/components/icons/cell";
import { CellsMergeIcon } from "@/components/icons/cells-merge";
import { CellsSplitIcon } from "@/components/icons/cells-split";
import { CementMixerIcon } from "@/components/icons/cement-mixer";
import { CertificateIcon } from "@/components/icons/certificate";
import { ChampagneIcon } from "@/components/icons/champagne";
import { Chart3dIcon } from "@/components/icons/chart-3d";
import { ChartSparkleIcon } from "@/components/icons/chart-sparkle";
import { ChatbotIcon } from "@/components/icons/chatbot";
import { CheckIcon } from "@/components/icons/check";
import { CheckCheckIcon } from "@/components/icons/check-check";
import { CheersIcon } from "@/components/icons/cheers";
import { CheeseIcon } from "@/components/icons/cheese";
import { ChefHatIcon } from "@/components/icons/chef-hat";
import { CherryIcon } from "@/components/icons/cherry";
import { ChessBishopIcon } from "@/components/icons/chess-bishop";
import { ChessKingIcon } from "@/components/icons/chess-king";
import { ChessKnightIcon } from "@/components/icons/chess-knight";
import { ChessPawnIcon } from "@/components/icons/chess-pawn";
import { ChessQueenIcon } from "@/components/icons/chess-queen";
import { ChessRookIcon } from "@/components/icons/chess-rook";
import { ChevronDownIcon } from "@/components/icons/chevron-down";
import { ChevronLeftIcon } from "@/components/icons/chevron-left";
import { ChevronRightIcon } from "@/components/icons/chevron-right";
import { ChevronUpIcon } from "@/components/icons/chevron-up";
import { ChevronsDownIcon } from "@/components/icons/chevrons-down";
import { ChevronsDownUpIcon } from "@/components/icons/chevrons-down-up";
import { ChevronsLeftIcon } from "@/components/icons/chevrons-left";
import { ChevronsLeftRightIcon } from "@/components/icons/chevrons-left-right";
import { ChevronsRightIcon } from "@/components/icons/chevrons-right";
import { ChevronsUpIcon } from "@/components/icons/chevrons-up";
import { ChevronsUpDownIcon } from "@/components/icons/chevrons-up-down";
import { ChickIcon } from "@/components/icons/chick";
import { ChiliIcon } from "@/components/icons/chili";
import { ChipAiIcon } from "@/components/icons/chip-ai";
import { ChiselIcon } from "@/components/icons/chisel";
import { ChocolateIcon } from "@/components/icons/chocolate";
import { ChopsticksIcon } from "@/components/icons/chopsticks";
import { ChurchIcon } from "@/components/icons/church";
import { CircleIcon } from "@/components/icons/circle";
import { CircleAlertIcon } from "@/components/icons/circle-alert";
import { CircleArrowDownIcon } from "@/components/icons/circle-arrow-down";
import { CircleArrowLeftIcon } from "@/components/icons/circle-arrow-left";
import { CircleArrowRightIcon } from "@/components/icons/circle-arrow-right";
import { CircleArrowUpIcon } from "@/components/icons/circle-arrow-up";
import { CircleArrowUpRightIcon } from "@/components/icons/circle-arrow-up-right";
import { CircleCheckIcon } from "@/components/icons/circle-check";
import { CircleChevronDownIcon } from "@/components/icons/circle-chevron-down";
import { CircleChevronLeftIcon } from "@/components/icons/circle-chevron-left";
import { CircleChevronRightIcon } from "@/components/icons/circle-chevron-right";
import { CircleChevronUpIcon } from "@/components/icons/circle-chevron-up";
import { CircleDashedIcon } from "@/components/icons/circle-dashed";
import { CircleDollarIcon } from "@/components/icons/circle-dollar";
import { CircleDotIcon } from "@/components/icons/circle-dot";
import { CircleEuroIcon } from "@/components/icons/circle-euro";
import { CircleHelpIcon } from "@/components/icons/circle-help";
import { CircleMinusIcon } from "@/components/icons/circle-minus";
import { CirclePauseIcon } from "@/components/icons/circle-pause";
import { CirclePesoIcon } from "@/components/icons/circle-peso";
import { CirclePlayIcon } from "@/components/icons/circle-play";
import { CirclePlusIcon } from "@/components/icons/circle-plus";
import { CirclePoundIcon } from "@/components/icons/circle-pound";
import { CircleRupeeIcon } from "@/components/icons/circle-rupee";
import { CircleSparkleIcon } from "@/components/icons/circle-sparkle";
import { CircleStopIcon } from "@/components/icons/circle-stop";
import { CircleUserIcon } from "@/components/icons/circle-user";
import { CircleWonIcon } from "@/components/icons/circle-won";
import { CircleXIcon } from "@/components/icons/circle-x";
import { CircleYenIcon } from "@/components/icons/circle-yen";
import { CitrusIcon } from "@/components/icons/citrus";
import { CityIcon } from "@/components/icons/city";
import { ClapperboardIcon } from "@/components/icons/clapperboard";
import { ClearFormattingIcon } from "@/components/icons/clear-formatting";
import { ClipboardIcon } from "@/components/icons/clipboard";
import { ClipboardCheckIcon } from "@/components/icons/clipboard-check";
import { ClipboardListIcon } from "@/components/icons/clipboard-list";
import { ClipboardPenIcon } from "@/components/icons/clipboard-pen";
import { ClipboardPlusIcon } from "@/components/icons/clipboard-plus";
import { ClipboardPulseIcon } from "@/components/icons/clipboard-pulse";
import { ClipboardXIcon } from "@/components/icons/clipboard-x";
import { ClocheIcon } from "@/components/icons/cloche";
import { ClockIcon } from "@/components/icons/clock";
import { ClockAlertIcon } from "@/components/icons/clock-alert";
import { ClockArrowDownIcon } from "@/components/icons/clock-arrow-down";
import { ClockArrowUpIcon } from "@/components/icons/clock-arrow-up";
import { ClockCheckIcon } from "@/components/icons/clock-check";
import { ClockPauseIcon } from "@/components/icons/clock-pause";
import { ClockPlusIcon } from "@/components/icons/clock-plus";
import { ClockTowerIcon } from "@/components/icons/clock-tower";
import { ClockXIcon } from "@/components/icons/clock-x";
import { CloudIcon } from "@/components/icons/cloud";
import { CloudAlertIcon } from "@/components/icons/cloud-alert";
import { CloudCheckIcon } from "@/components/icons/cloud-check";
import { CloudCodeIcon } from "@/components/icons/cloud-code";
import { CloudDownloadIcon } from "@/components/icons/cloud-download";
import { CloudFogIcon } from "@/components/icons/cloud-fog";
import { CloudLightningIcon } from "@/components/icons/cloud-lightning";
import { CloudLockIcon } from "@/components/icons/cloud-lock";
import { CloudMoonIcon } from "@/components/icons/cloud-moon";
import { CloudOffIcon } from "@/components/icons/cloud-off";
import { CloudRainIcon } from "@/components/icons/cloud-rain";
import { CloudSnowIcon } from "@/components/icons/cloud-snow";
import { CloudSunIcon } from "@/components/icons/cloud-sun";
import { CloudSyncIcon } from "@/components/icons/cloud-sync";
import { CloudUploadIcon } from "@/components/icons/cloud-upload";
import { CloudXIcon } from "@/components/icons/cloud-x";
import { CloverIcon } from "@/components/icons/clover";
import { ClubIcon } from "@/components/icons/club";
import { ClusterIcon } from "@/components/icons/cluster";
import { CoatIcon } from "@/components/icons/coat";
import { CoconutIcon } from "@/components/icons/coconut";
import { CodeIcon } from "@/components/icons/code";
import { CodeSparkleIcon } from "@/components/icons/code-sparkle";
import { CoffeeIcon } from "@/components/icons/coffee";
import { CoffeeBeanIcon } from "@/components/icons/coffee-bean";
import { CoffeeToGoIcon } from "@/components/icons/coffee-to-go";
import { CoinsIcon } from "@/components/icons/coins";
import { CollapsibleIcon } from "@/components/icons/collapsible";
import { ColumnDeleteIcon } from "@/components/icons/column-delete";
import { ColumnInsertLeftIcon } from "@/components/icons/column-insert-left";
import { ColumnInsertRightIcon } from "@/components/icons/column-insert-right";
import { ColumnsIcon } from "@/components/icons/columns";
import { CombIcon } from "@/components/icons/comb";
import { CombinationLockIcon } from "@/components/icons/combination-lock";
import { ComboChartIcon } from "@/components/icons/combo-chart";
import { CometIcon } from "@/components/icons/comet";
import { CommandIcon } from "@/components/icons/command";
import { CommitCheckIcon } from "@/components/icons/commit-check";
import { CompassIcon } from "@/components/icons/compass";
import { ComponentIcon } from "@/components/icons/component";
import { ComputerTowerIcon } from "@/components/icons/computer-tower";
import { ConfettiIcon } from "@/components/icons/confetti";
import { ContactIcon } from "@/components/icons/contact";
import { ContainerIcon } from "@/components/icons/container";
import { ContainerShipIcon } from "@/components/icons/container-ship";
import { ContainersIcon } from "@/components/icons/containers";
import { ContractIcon } from "@/components/icons/contract";
import { ContrastIcon } from "@/components/icons/contrast";
import { ConveyorIcon } from "@/components/icons/conveyor";
import { CookieIcon } from "@/components/icons/cookie";
import { CookieConsentIcon } from "@/components/icons/cookie-consent";
import { CookingPotIcon } from "@/components/icons/cooking-pot";
import { CoolIcon } from "@/components/icons/cool";
import { CopyIcon } from "@/components/icons/copy";
import { CopyrightIcon } from "@/components/icons/copyright";
import { CornIcon } from "@/components/icons/corn";
import { CornerDownLeftIcon } from "@/components/icons/corner-down-left";
import { CornerDownRightIcon } from "@/components/icons/corner-down-right";
import { CornerRadiusIcon } from "@/components/icons/corner-radius";
import { CornerUpLeftIcon } from "@/components/icons/corner-up-left";
import { CornerUpRightIcon } from "@/components/icons/corner-up-right";
import { CottonSwabIcon } from "@/components/icons/cotton-swab";
import { CountdownIcon } from "@/components/icons/countdown";
import { CowIcon } from "@/components/icons/cow";
import { CpuIcon } from "@/components/icons/cpu";
import { CrabIcon } from "@/components/icons/crab";
import { CraneIcon } from "@/components/icons/crane";
import { CreamTubeIcon } from "@/components/icons/cream-tube";
import { CreditCardIcon } from "@/components/icons/credit-card";
import { CroissantIcon } from "@/components/icons/croissant";
import { CropIcon } from "@/components/icons/crop";
import { CrosshairIcon } from "@/components/icons/crosshair";
import { CrownIcon } from "@/components/icons/crown";
import { CryIcon } from "@/components/icons/cry";
import { CupcakeIcon } from "@/components/icons/cupcake";
import { CursorIcon } from "@/components/icons/cursor";
import { CursorClickIcon } from "@/components/icons/cursor-click";
import { CurtainsIcon } from "@/components/icons/curtains";
import { CycleIcon } from "@/components/icons/cycle";
import { DashboardIcon } from "@/components/icons/dashboard";
import { DatabaseIcon } from "@/components/icons/database";
import { DatabaseCheckIcon } from "@/components/icons/database-check";
import { DatabaseDownIcon } from "@/components/icons/database-down";
import { DatabaseMinusIcon } from "@/components/icons/database-minus";
import { DatabasePlusIcon } from "@/components/icons/database-plus";
import { DatabaseSearchIcon } from "@/components/icons/database-search";
import { DatabaseSparkleIcon } from "@/components/icons/database-sparkle";
import { DatabaseUpIcon } from "@/components/icons/database-up";
import { DatabaseXIcon } from "@/components/icons/database-x";
import { DatabaseZapIcon } from "@/components/icons/database-zap";
import { DeerIcon } from "@/components/icons/deer";
import { DesertIcon } from "@/components/icons/desert";
import { DeskIcon } from "@/components/icons/desk";
import { DesktopComputerIcon } from "@/components/icons/desktop-computer";
import { DialogIcon } from "@/components/icons/dialog";
import { DiamondIcon } from "@/components/icons/diamond";
import { DiceIcon } from "@/components/icons/dice";
import { DigitalClockIcon } from "@/components/icons/digital-clock";
import { DiscIcon } from "@/components/icons/disc";
import { DistributeHorizontalIcon } from "@/components/icons/distribute-horizontal";
import { DistributeVerticalIcon } from "@/components/icons/distribute-vertical";
import { DivideIcon } from "@/components/icons/divide";
import { DizzyIcon } from "@/components/icons/dizzy";
import { DnaIcon } from "@/components/icons/dna";
import { DoctorIcon } from "@/components/icons/doctor";
import { DogIcon } from "@/components/icons/dog";
import { DogHouseIcon } from "@/components/icons/dog-house";
import { DollarSignIcon } from "@/components/icons/dollar-sign";
import { DomeCameraIcon } from "@/components/icons/dome-camera";
import { DominoIcon } from "@/components/icons/domino";
import { DonutIcon } from "@/components/icons/donut";
import { DonutChartIcon } from "@/components/icons/donut-chart";
import { DoorIcon } from "@/components/icons/door";
import { DoorOpenIcon } from "@/components/icons/door-open";
import { DoorbellIcon } from "@/components/icons/doorbell";
import { DotsGridIcon } from "@/components/icons/dots-grid";
import { DownloadIcon } from "@/components/icons/download";
import { DrawingCompassIcon } from "@/components/icons/drawing-compass";
import { DressIcon } from "@/components/icons/dress";
import { DresserIcon } from "@/components/icons/dresser";
import { DrillIcon } from "@/components/icons/drill";
import { DroneIcon } from "@/components/icons/drone";
import { DropCapIcon } from "@/components/icons/drop-cap";
import { DropdownIcon } from "@/components/icons/dropdown";
import { DropletIcon } from "@/components/icons/droplet";
import { DropletPlusIcon } from "@/components/icons/droplet-plus";
import { DropletsIcon } from "@/components/icons/droplets";
import { DrumIcon } from "@/components/icons/drum";
import { DrumstickIcon } from "@/components/icons/drumstick";
import { DualMonitorIcon } from "@/components/icons/dual-monitor";
import { DuckIcon } from "@/components/icons/duck";
import { DumbbellIcon } from "@/components/icons/dumbbell";
import { DumpTruckIcon } from "@/components/icons/dump-truck";
import { DumplingIcon } from "@/components/icons/dumpling";
import { EarIcon } from "@/components/icons/ear";
import { EarbudsIcon } from "@/components/icons/earbuds";
import { EarbudsCaseIcon } from "@/components/icons/earbuds-case";
import { EarringsIcon } from "@/components/icons/earrings";
import { EarthquakeIcon } from "@/components/icons/earthquake";
import { EasterEggIcon } from "@/components/icons/easter-egg";
import { EclipseIcon } from "@/components/icons/eclipse";
import { EdgeNetworkIcon } from "@/components/icons/edge-network";
import { EggIcon } from "@/components/icons/egg";
import { EggplantIcon } from "@/components/icons/eggplant";
import { ElephantIcon } from "@/components/icons/elephant";
import { ElevatorIcon } from "@/components/icons/elevator";
import { EmojiPlusIcon } from "@/components/icons/emoji-plus";
import { EngineIcon } from "@/components/icons/engine";
import { EnvironmentIcon } from "@/components/icons/environment";
import { EqualIcon } from "@/components/icons/equal";
import { EraserIcon } from "@/components/icons/eraser";
import { EthernetPortIcon } from "@/components/icons/ethernet-port";
import { EvChargerIcon } from "@/components/icons/ev-charger";
import { ExamIcon } from "@/components/icons/exam";
import { ExcavatorIcon } from "@/components/icons/excavator";
import { ExpandIcon } from "@/components/icons/expand";
import { ExternalLinkIcon } from "@/components/icons/external-link";
import { EyeIcon } from "@/components/icons/eye";
import { EyeDropsIcon } from "@/components/icons/eye-drops";
import { EyeOffIcon } from "@/components/icons/eye-off";
import { EyeScanIcon } from "@/components/icons/eye-scan";
import { EyeSparkleIcon } from "@/components/icons/eye-sparkle";
import { FaceMaskIcon } from "@/components/icons/face-mask";
import { FactoryIcon } from "@/components/icons/factory";
import { FamilyIcon } from "@/components/icons/family";
import { FanIcon } from "@/components/icons/fan";
import { FastForwardIcon } from "@/components/icons/fast-forward";
import { FaucetIcon } from "@/components/icons/faucet";
import { FeatherIcon } from "@/components/icons/feather";
import { FenceIcon } from "@/components/icons/fence";
import { FerrisWheelIcon } from "@/components/icons/ferris-wheel";
import { FileIcon } from "@/components/icons/file";
import { FileArchiveIcon } from "@/components/icons/file-archive";
import { FileAudioIcon } from "@/components/icons/file-audio";
import { FileChartIcon } from "@/components/icons/file-chart";
import { FileCheckIcon } from "@/components/icons/file-check";
import { FileClockIcon } from "@/components/icons/file-clock";
import { FileCodeIcon } from "@/components/icons/file-code";
import { FileDiffIcon } from "@/components/icons/file-diff";
import { FileDollarIcon } from "@/components/icons/file-dollar";
import { FileDownIcon } from "@/components/icons/file-down";
import { FileHeartIcon } from "@/components/icons/file-heart";
import { FileImageIcon } from "@/components/icons/file-image";
import { FileJsonIcon } from "@/components/icons/file-json";
import { FileKeyIcon } from "@/components/icons/file-key";
import { FileLockIcon } from "@/components/icons/file-lock";
import { FileMinusIcon } from "@/components/icons/file-minus";
import { FilePenIcon } from "@/components/icons/file-pen";
import { FilePercentIcon } from "@/components/icons/file-percent";
import { FilePlusIcon } from "@/components/icons/file-plus";
import { FilePulseIcon } from "@/components/icons/file-pulse";
import { FileQuestionIcon } from "@/components/icons/file-question";
import { FileSearchIcon } from "@/components/icons/file-search";
import { FileShieldIcon } from "@/components/icons/file-shield";
import { FileSignatureIcon } from "@/components/icons/file-signature";
import { FileSparkleIcon } from "@/components/icons/file-sparkle";
import { FileStarIcon } from "@/components/icons/file-star";
import { FileTableIcon } from "@/components/icons/file-table";
import { FileTerminalIcon } from "@/components/icons/file-terminal";
import { FileTextIcon } from "@/components/icons/file-text";
import { FileUpIcon } from "@/components/icons/file-up";
import { FileUserIcon } from "@/components/icons/file-user";
import { FileVideoIcon } from "@/components/icons/file-video";
import { FileWarningIcon } from "@/components/icons/file-warning";
import { FileXIcon } from "@/components/icons/file-x";
import { FilesIcon } from "@/components/icons/files";
import { FilmIcon } from "@/components/icons/film";
import { FilterIcon } from "@/components/icons/filter";
import { FindReplaceIcon } from "@/components/icons/find-replace";
import { FineTuneIcon } from "@/components/icons/fine-tune";
import { FingerprintIcon } from "@/components/icons/fingerprint";
import { FingerprintCheckIcon } from "@/components/icons/fingerprint-check";
import { FingerprintScanIcon } from "@/components/icons/fingerprint-scan";
import { FinishFlagIcon } from "@/components/icons/finish-flag";
import { FireExtinguisherIcon } from "@/components/icons/fire-extinguisher";
import { FirecrackerIcon } from "@/components/icons/firecracker";
import { FireplaceIcon } from "@/components/icons/fireplace";
import { FireworksIcon } from "@/components/icons/fireworks";
import { FirstAidKitIcon } from "@/components/icons/first-aid-kit";
import { FirstPlaceIcon } from "@/components/icons/first-place";
import { FishIcon } from "@/components/icons/fish";
import { FishBowlIcon } from "@/components/icons/fish-bowl";
import { FishingRodIcon } from "@/components/icons/fishing-rod";
import { FlagIcon } from "@/components/icons/flag";
import { FlameIcon } from "@/components/icons/flame";
import { FlamingoIcon } from "@/components/icons/flamingo";
import { FlashCardsIcon } from "@/components/icons/flash-cards";
import { FlashlightIcon } from "@/components/icons/flashlight";
import { FlaskIcon } from "@/components/icons/flask";
import { FlaskRoundIcon } from "@/components/icons/flask-round";
import { FlipHorizontalIcon } from "@/components/icons/flip-horizontal";
import { FlipVerticalIcon } from "@/components/icons/flip-vertical";
import { FloodIcon } from "@/components/icons/flood";
import { FloorPlanIcon } from "@/components/icons/floor-plan";
import { FlowchartIcon } from "@/components/icons/flowchart";
import { FlowerIcon } from "@/components/icons/flower";
import { FoldVerticalIcon } from "@/components/icons/fold-vertical";
import { FolderIcon } from "@/components/icons/folder";
import { FolderCheckIcon } from "@/components/icons/folder-check";
import { FolderCodeIcon } from "@/components/icons/folder-code";
import { FolderDownIcon } from "@/components/icons/folder-down";
import { FolderGitIcon } from "@/components/icons/folder-git";
import { FolderHeartIcon } from "@/components/icons/folder-heart";
import { FolderImageIcon } from "@/components/icons/folder-image";
import { FolderKeyIcon } from "@/components/icons/folder-key";
import { FolderLockIcon } from "@/components/icons/folder-lock";
import { FolderMedicalIcon } from "@/components/icons/folder-medical";
import { FolderMinusIcon } from "@/components/icons/folder-minus";
import { FolderOpenIcon } from "@/components/icons/folder-open";
import { FolderPlusIcon } from "@/components/icons/folder-plus";
import { FolderSearchIcon } from "@/components/icons/folder-search";
import { FolderSparkleIcon } from "@/components/icons/folder-sparkle";
import { FolderStarIcon } from "@/components/icons/folder-star";
import { FolderSyncIcon } from "@/components/icons/folder-sync";
import { FolderUpIcon } from "@/components/icons/folder-up";
import { FolderUserIcon } from "@/components/icons/folder-user";
import { FolderXIcon } from "@/components/icons/folder-x";
import { FoldersIcon } from "@/components/icons/folders";
import { FontIcon } from "@/components/icons/font";
import { FootIcon } from "@/components/icons/foot";
import { FootnoteIcon } from "@/components/icons/footnote";
import { FootprintsIcon } from "@/components/icons/footprints";
import { ForSaleIcon } from "@/components/icons/for-sale";
import { ForecastIcon } from "@/components/icons/forecast";
import { ForkIcon } from "@/components/icons/fork";
import { ForkliftIcon } from "@/components/icons/forklift";
import { ForwardIcon } from "@/components/icons/forward";
import { FossilIcon } from "@/components/icons/fossil";
import { FountainIcon } from "@/components/icons/fountain";
import { FountainPenIcon } from "@/components/icons/fountain-pen";
import { FoxIcon } from "@/components/icons/fox";
import { FragileIcon } from "@/components/icons/fragile";
import { FrameIcon } from "@/components/icons/frame";
import { FriedEggIcon } from "@/components/icons/fried-egg";
import { FriesIcon } from "@/components/icons/fries";
import { FrogIcon } from "@/components/icons/frog";
import { FrownIcon } from "@/components/icons/frown";
import { FryingPanIcon } from "@/components/icons/frying-pan";
import { FuelIcon } from "@/components/icons/fuel";
import { FullMoonIcon } from "@/components/icons/full-moon";
import { FunctionIcon } from "@/components/icons/function";
import { FunnelIcon } from "@/components/icons/funnel";
import { FunnelPlusIcon } from "@/components/icons/funnel-plus";
import { FunnelXIcon } from "@/components/icons/funnel-x";
import { GalaxyIcon } from "@/components/icons/galaxy";
import { GameConsoleIcon } from "@/components/icons/game-console";
import { GamepadIcon } from "@/components/icons/gamepad";
import { GanttChartIcon } from "@/components/icons/gantt-chart";
import { GapIcon } from "@/components/icons/gap";
import { GarageIcon } from "@/components/icons/garage";
import { GarlicIcon } from "@/components/icons/garlic";
import { GaugeIcon } from "@/components/icons/gauge";
import { GavelIcon } from "@/components/icons/gavel";
import { GemIcon } from "@/components/icons/gem";
import { GhostIcon } from "@/components/icons/ghost";
import { GiftIcon } from "@/components/icons/gift";
import { GiftCardIcon } from "@/components/icons/gift-card";
import { GingerbreadIcon } from "@/components/icons/gingerbread";
import { GitBranchIcon } from "@/components/icons/git-branch";
import { GitBranchPlusIcon } from "@/components/icons/git-branch-plus";
import { GitCommitIcon } from "@/components/icons/git-commit";
import { GitCompareIcon } from "@/components/icons/git-compare";
import { GitForkIcon } from "@/components/icons/git-fork";
import { GitMergeIcon } from "@/components/icons/git-merge";
import { GitPullRequestIcon } from "@/components/icons/git-pull-request";
import { GitPullRequestClosedIcon } from "@/components/icons/git-pull-request-closed";
import { GitPullRequestDraftIcon } from "@/components/icons/git-pull-request-draft";
import { GlassesIcon } from "@/components/icons/glasses";
import { GlobeIcon } from "@/components/icons/globe";
import { GloveIcon } from "@/components/icons/glove";
import { GlucoseMeterIcon } from "@/components/icons/glucose-meter";
import { GoalIcon } from "@/components/icons/goal";
import { GogglesIcon } from "@/components/icons/goggles";
import { GoldBarsIcon } from "@/components/icons/gold-bars";
import { GolfIcon } from "@/components/icons/golf";
import { GpuIcon } from "@/components/icons/gpu";
import { GradientIcon } from "@/components/icons/gradient";
import { GraduationCapIcon } from "@/components/icons/graduation-cap";
import { GrapeIcon } from "@/components/icons/grape";
import { GreaterThanIcon } from "@/components/icons/greater-than";
import { GridIcon } from "@/components/icons/grid";
import { GridPlusIcon } from "@/components/icons/grid-plus";
import { GrillIcon } from "@/components/icons/grill";
import { GripVerticalIcon } from "@/components/icons/grip-vertical";
import { GroupIcon } from "@/components/icons/group";
import { GuitarIcon } from "@/components/icons/guitar";
import { HairDryerIcon } from "@/components/icons/hair-dryer";
import { HammerIcon } from "@/components/icons/hammer";
import { HandIcon } from "@/components/icons/hand";
import { HandCoinsIcon } from "@/components/icons/hand-coins";
import { HandTruckIcon } from "@/components/icons/hand-truck";
import { HandbagIcon } from "@/components/icons/handbag";
import { HandcuffsIcon } from "@/components/icons/handcuffs";
import { HandshakeIcon } from "@/components/icons/handshake";
import { HangerIcon } from "@/components/icons/hanger";
import { HardDiskIcon } from "@/components/icons/hard-disk";
import { HardDriveIcon } from "@/components/icons/hard-drive";
import { HardHatIcon } from "@/components/icons/hard-hat";
import { HarpIcon } from "@/components/icons/harp";
import { HashIcon } from "@/components/icons/hash";
import { HeadingIcon } from "@/components/icons/heading";
import { Heading1Icon } from "@/components/icons/heading-1";
import { Heading2Icon } from "@/components/icons/heading-2";
import { Heading3Icon } from "@/components/icons/heading-3";
import { Heading4Icon } from "@/components/icons/heading-4";
import { HeadphonesIcon } from "@/components/icons/headphones";
import { HeadsetIcon } from "@/components/icons/headset";
import { HeartIcon } from "@/components/icons/heart";
import { HeartBrokenIcon } from "@/components/icons/heart-broken";
import { HeartCheckIcon } from "@/components/icons/heart-check";
import { HeartEyesIcon } from "@/components/icons/heart-eyes";
import { HeartMinusIcon } from "@/components/icons/heart-minus";
import { HeartMonitorIcon } from "@/components/icons/heart-monitor";
import { HeartOffIcon } from "@/components/icons/heart-off";
import { HeartPlusIcon } from "@/components/icons/heart-plus";
import { HeartPulseIcon } from "@/components/icons/heart-pulse";
import { HeartbeatIcon } from "@/components/icons/heartbeat";
import { HeatmapIcon } from "@/components/icons/heatmap";
import { HelicopterIcon } from "@/components/icons/helicopter";
import { HexagonIcon } from "@/components/icons/hexagon";
import { HighHeelIcon } from "@/components/icons/high-heel";
import { HighlighterIcon } from "@/components/icons/highlighter";
import { HistogramIcon } from "@/components/icons/histogram";
import { HistoryIcon } from "@/components/icons/history";
import { HockeyIcon } from "@/components/icons/hockey";
import { HomeIcon } from "@/components/icons/home";
import { HoneyIcon } from "@/components/icons/honey";
import { HoodieIcon } from "@/components/icons/hoodie";
import { HorseshoeIcon } from "@/components/icons/horseshoe";
import { HospitalIcon } from "@/components/icons/hospital";
import { HospitalBedIcon } from "@/components/icons/hospital-bed";
import { HotAirBalloonIcon } from "@/components/icons/hot-air-balloon";
import { HotDogIcon } from "@/components/icons/hot-dog";
import { HotSpringIcon } from "@/components/icons/hot-spring";
import { HotelIcon } from "@/components/icons/hotel";
import { HourglassIcon } from "@/components/icons/hourglass";
import { HouseBoltIcon } from "@/components/icons/house-bolt";
import { HouseCheckIcon } from "@/components/icons/house-check";
import { HouseClockIcon } from "@/components/icons/house-clock";
import { HouseDollarIcon } from "@/components/icons/house-dollar";
import { HouseDropletIcon } from "@/components/icons/house-droplet";
import { HouseHeartIcon } from "@/components/icons/house-heart";
import { HouseLockIcon } from "@/components/icons/house-lock";
import { HousePercentIcon } from "@/components/icons/house-percent";
import { HousePlusIcon } from "@/components/icons/house-plus";
import { HouseSearchIcon } from "@/components/icons/house-search";
import { HouseUserIcon } from "@/components/icons/house-user";
import { HouseWifiIcon } from "@/components/icons/house-wifi";
import { HouseXIcon } from "@/components/icons/house-x";
import { IceCreamIcon } from "@/components/icons/ice-cream";
import { IceSkateIcon } from "@/components/icons/ice-skate";
import { IdCardIcon } from "@/components/icons/id-card";
import { IglooIcon } from "@/components/icons/igloo";
import { ImageIcon } from "@/components/icons/image";
import { ImagePlusIcon } from "@/components/icons/image-plus";
import { ImageSparkleIcon } from "@/components/icons/image-sparkle";
import { ImagesIcon } from "@/components/icons/images";
import { InboxIcon } from "@/components/icons/inbox";
import { IncognitoIcon } from "@/components/icons/incognito";
import { IndentIcon } from "@/components/icons/indent";
import { InfinityIcon } from "@/components/icons/infinity";
import { InfoIcon } from "@/components/icons/info";
import { InhalerIcon } from "@/components/icons/inhaler";
import { IntestineIcon } from "@/components/icons/intestine";
import { IronIcon } from "@/components/icons/iron";
import { IronTowerIcon } from "@/components/icons/iron-tower";
import { IslandIcon } from "@/components/icons/island";
import { ItalicIcon } from "@/components/icons/italic";
import { IvDripIcon } from "@/components/icons/iv-drip";
import { JackOLanternIcon } from "@/components/icons/jack-o-lantern";
import { JamIcon } from "@/components/icons/jam";
import { JeepneyIcon } from "@/components/icons/jeepney";
import { JellyfishIcon } from "@/components/icons/jellyfish";
import { JerseyIcon } from "@/components/icons/jersey";
import { JoystickIcon } from "@/components/icons/joystick";
import { JuiceIcon } from "@/components/icons/juice";
import { JumpRopeIcon } from "@/components/icons/jump-rope";
import { KanbanIcon } from "@/components/icons/kanban";
import { KebabIcon } from "@/components/icons/kebab";
import { KeepDryIcon } from "@/components/icons/keep-dry";
import { KettleIcon } from "@/components/icons/kettle";
import { KettlebellIcon } from "@/components/icons/kettlebell";
import { KeyIcon } from "@/components/icons/key";
import { KeyCardIcon } from "@/components/icons/key-card";
import { KeyOldIcon } from "@/components/icons/key-old";
import { KeyboardIcon } from "@/components/icons/keyboard";
import { KeycapIcon } from "@/components/icons/keycap";
import { KidneysIcon } from "@/components/icons/kidneys";
import { KiteIcon } from "@/components/icons/kite";
import { KiwiIcon } from "@/components/icons/kiwi";
import { KnifeIcon } from "@/components/icons/knife";
import { KoalaIcon } from "@/components/icons/koala";
import { KpiCardIcon } from "@/components/icons/kpi-card";
import { LabelIcon } from "@/components/icons/label";
import { LadderIcon } from "@/components/icons/ladder";
import { LadybugIcon } from "@/components/icons/ladybug";
import { LambdaIcon } from "@/components/icons/lambda";
import { LampIcon } from "@/components/icons/lamp";
import { LandPlotIcon } from "@/components/icons/land-plot";
import { LandmarkIcon } from "@/components/icons/landmark";
import { LanguagesIcon } from "@/components/icons/languages";
import { LanternIcon } from "@/components/icons/lantern";
import { LaptopIcon } from "@/components/icons/laptop";
import { LaptopCheckIcon } from "@/components/icons/laptop-check";
import { LaptopCodeIcon } from "@/components/icons/laptop-code";
import { LassoIcon } from "@/components/icons/lasso";
import { LaughIcon } from "@/components/icons/laugh";
import { LaundryBasketIcon } from "@/components/icons/laundry-basket";
import { LaurelIcon } from "@/components/icons/laurel";
import { LawnMowerIcon } from "@/components/icons/lawn-mower";
import { LayersIcon } from "@/components/icons/layers";
import { LayoutIcon } from "@/components/icons/layout";
import { LayoutListIcon } from "@/components/icons/layout-list";
import { LeafIcon } from "@/components/icons/leaf";
import { LeaningTowerIcon } from "@/components/icons/leaning-tower";
import { LedIcon } from "@/components/icons/led";
import { LessThanIcon } from "@/components/icons/less-than";
import { LetterCaseIcon } from "@/components/icons/letter-case";
import { LetterSpacingIcon } from "@/components/icons/letter-spacing";
import { LevelIcon } from "@/components/icons/level";
import { LibraryIcon } from "@/components/icons/library";
import { LifebuoyIcon } from "@/components/icons/lifebuoy";
import { LightSwitchIcon } from "@/components/icons/light-switch";
import { LightbulbIcon } from "@/components/icons/lightbulb";
import { LightbulbSparkleIcon } from "@/components/icons/lightbulb-sparkle";
import { LighthouseIcon } from "@/components/icons/lighthouse";
import { LineChartIcon } from "@/components/icons/line-chart";
import { LineHeightIcon } from "@/components/icons/line-height";
import { LinkIcon } from "@/components/icons/link";
import { LinkOffIcon } from "@/components/icons/link-off";
import { LionIcon } from "@/components/icons/lion";
import { LipsIcon } from "@/components/icons/lips";
import { LipstickIcon } from "@/components/icons/lipstick";
import { ListIcon } from "@/components/icons/list";
import { ListBoxIcon } from "@/components/icons/list-box";
import { ListCheckIcon } from "@/components/icons/list-check";
import { ListChecksIcon } from "@/components/icons/list-checks";
import { ListFilterIcon } from "@/components/icons/list-filter";
import { ListMinusIcon } from "@/components/icons/list-minus";
import { ListMusicIcon } from "@/components/icons/list-music";
import { ListOrderedIcon } from "@/components/icons/list-ordered";
import { ListPlusIcon } from "@/components/icons/list-plus";
import { ListReorderIcon } from "@/components/icons/list-reorder";
import { ListSearchIcon } from "@/components/icons/list-search";
import { ListStarIcon } from "@/components/icons/list-star";
import { ListTreeIcon } from "@/components/icons/list-tree";
import { ListVideoIcon } from "@/components/icons/list-video";
import { ListXIcon } from "@/components/icons/list-x";
import { LiveIcon } from "@/components/icons/live";
import { LiverIcon } from "@/components/icons/liver";
import { LoadBalancerIcon } from "@/components/icons/load-balancer";
import { LoaderIcon } from "@/components/icons/loader";
import { LocateIcon } from "@/components/icons/locate";
import { LocationMedicalIcon } from "@/components/icons/location-medical";
import { LockIcon } from "@/components/icons/lock";
import { LockBrokenIcon } from "@/components/icons/lock-broken";
import { LockCheckIcon } from "@/components/icons/lock-check";
import { LockClockIcon } from "@/components/icons/lock-clock";
import { LockOpenIcon } from "@/components/icons/lock-open";
import { LockPasswordIcon } from "@/components/icons/lock-password";
import { LockPlusIcon } from "@/components/icons/lock-plus";
import { LockXIcon } from "@/components/icons/lock-x";
import { LogIcon } from "@/components/icons/log";
import { LogInIcon } from "@/components/icons/log-in";
import { LogOutIcon } from "@/components/icons/log-out";
import { LogsIcon } from "@/components/icons/logs";
import { LollipopIcon } from "@/components/icons/lollipop";
import { LotionIcon } from "@/components/icons/lotion";
import { LotusIcon } from "@/components/icons/lotus";
import { LowercaseIcon } from "@/components/icons/lowercase";
import { LuggageIcon } from "@/components/icons/luggage";
import { LunchBoxIcon } from "@/components/icons/lunch-box";
import { LungsIcon } from "@/components/icons/lungs";
import { MacaronIcon } from "@/components/icons/macaron";
import { MagnetIcon } from "@/components/icons/magnet";
import { MagneticFieldIcon } from "@/components/icons/magnetic-field";
import { MailIcon } from "@/components/icons/mail";
import { MailAlertIcon } from "@/components/icons/mail-alert";
import { MailCheckIcon } from "@/components/icons/mail-check";
import { MailClockIcon } from "@/components/icons/mail-clock";
import { MailHeartIcon } from "@/components/icons/mail-heart";
import { MailMinusIcon } from "@/components/icons/mail-minus";
import { MailOpenIcon } from "@/components/icons/mail-open";
import { MailPlusIcon } from "@/components/icons/mail-plus";
import { MailSearchIcon } from "@/components/icons/mail-search";
import { MailSparkleIcon } from "@/components/icons/mail-sparkle";
import { MailXIcon } from "@/components/icons/mail-x";
import { MailboxIcon } from "@/components/icons/mailbox";
import { MapIcon } from "@/components/icons/map";
import { MapPinIcon } from "@/components/icons/map-pin";
import { MapPinCheckIcon } from "@/components/icons/map-pin-check";
import { MapPinPlusIcon } from "@/components/icons/map-pin-plus";
import { MapPinXIcon } from "@/components/icons/map-pin-x";
import { MaracasIcon } from "@/components/icons/maracas";
import { MarginIcon } from "@/components/icons/margin";
import { MartiniIcon } from "@/components/icons/martini";
import { MasonryIcon } from "@/components/icons/masonry";
import { MassageIcon } from "@/components/icons/massage";
import { MatrixIcon } from "@/components/icons/matrix";
import { MaximizeIcon } from "@/components/icons/maximize";
import { MedalIcon } from "@/components/icons/medal";
import { MedicalCrossIcon } from "@/components/icons/medical-cross";
import { MeditationIcon } from "@/components/icons/meditation";
import { MeetingTableIcon } from "@/components/icons/meeting-table";
import { MegaphoneIcon } from "@/components/icons/megaphone";
import { MegaphoneOffIcon } from "@/components/icons/megaphone-off";
import { MehIcon } from "@/components/icons/meh";
import { MenorahIcon } from "@/components/icons/menorah";
import { MenuIcon } from "@/components/icons/menu";
import { MergeIcon } from "@/components/icons/merge";
import { MessageIcon } from "@/components/icons/message";
import { MessageCheckIcon } from "@/components/icons/message-check";
import { MessageCodeIcon } from "@/components/icons/message-code";
import { MessageDotsIcon } from "@/components/icons/message-dots";
import { MessageHeartIcon } from "@/components/icons/message-heart";
import { MessageLockIcon } from "@/components/icons/message-lock";
import { MessageMedicalIcon } from "@/components/icons/message-medical";
import { MessageMinusIcon } from "@/components/icons/message-minus";
import { MessageOffIcon } from "@/components/icons/message-off";
import { MessagePlusIcon } from "@/components/icons/message-plus";
import { MessageQuestionIcon } from "@/components/icons/message-question";
import { MessageQuoteIcon } from "@/components/icons/message-quote";
import { MessageSparkleIcon } from "@/components/icons/message-sparkle";
import { MessageStarIcon } from "@/components/icons/message-star";
import { MessageTextIcon } from "@/components/icons/message-text";
import { MessageUserIcon } from "@/components/icons/message-user";
import { MessageXIcon } from "@/components/icons/message-x";
import { MessagesIcon } from "@/components/icons/messages";
import { MetronomeIcon } from "@/components/icons/metronome";
import { MicIcon } from "@/components/icons/mic";
import { MicOffIcon } from "@/components/icons/mic-off";
import { MicroscopeIcon } from "@/components/icons/microscope";
import { MicrowaveIcon } from "@/components/icons/microwave";
import { MilestoneIcon } from "@/components/icons/milestone";
import { MilkIcon } from "@/components/icons/milk";
import { MindMapIcon } from "@/components/icons/mind-map";
import { MinimizeIcon } from "@/components/icons/minimize";
import { MinusIcon } from "@/components/icons/minus";
import { MirrorIcon } from "@/components/icons/mirror";
import { MixerIcon } from "@/components/icons/mixer";
import { MoleculeIcon } from "@/components/icons/molecule";
import { MoneyBagIcon } from "@/components/icons/money-bag";
import { MoneyTransferIcon } from "@/components/icons/money-transfer";
import { MonitorIcon } from "@/components/icons/monitor";
import { MonitorCheckIcon } from "@/components/icons/monitor-check";
import { MonitorCodeIcon } from "@/components/icons/monitor-code";
import { MonitorDownIcon } from "@/components/icons/monitor-down";
import { MonitorLockIcon } from "@/components/icons/monitor-lock";
import { MonitorPlayIcon } from "@/components/icons/monitor-play";
import { MonitorSmartphoneIcon } from "@/components/icons/monitor-smartphone";
import { MonitorXIcon } from "@/components/icons/monitor-x";
import { MonkeyIcon } from "@/components/icons/monkey";
import { MoonIcon } from "@/components/icons/moon";
import { MoonStarIcon } from "@/components/icons/moon-star";
import { MopIcon } from "@/components/icons/mop";
import { MopedIcon } from "@/components/icons/moped";
import { MoreIcon } from "@/components/icons/more";
import { MosqueIcon } from "@/components/icons/mosque";
import { MotherboardIcon } from "@/components/icons/motherboard";
import { MotionSensorIcon } from "@/components/icons/motion-sensor";
import { MotorcycleIcon } from "@/components/icons/motorcycle";
import { MountainIcon } from "@/components/icons/mountain";
import { MouseIcon } from "@/components/icons/mouse";
import { MouseAnimalIcon } from "@/components/icons/mouse-animal";
import { MouseLeftIcon } from "@/components/icons/mouse-left";
import { MouseRightIcon } from "@/components/icons/mouse-right";
import { MouseScrollIcon } from "@/components/icons/mouse-scroll";
import { MoustacheIcon } from "@/components/icons/moustache";
import { MoveIcon } from "@/components/icons/move";
import { MoveDiagonalIcon } from "@/components/icons/move-diagonal";
import { MoveHorizontalIcon } from "@/components/icons/move-horizontal";
import { MoveVerticalIcon } from "@/components/icons/move-vertical";
import { MushroomIcon } from "@/components/icons/mushroom";
import { MusicIcon } from "@/components/icons/music";
import { NailIcon } from "@/components/icons/nail";
import { NailPolishIcon } from "@/components/icons/nail-polish";
import { NameBadgeIcon } from "@/components/icons/name-badge";
import { NavigationIcon } from "@/components/icons/navigation";
import { NecklaceIcon } from "@/components/icons/necklace";
import { NetworkIcon } from "@/components/icons/network";
import { NeuralNetworkIcon } from "@/components/icons/neural-network";
import { NewspaperIcon } from "@/components/icons/newspaper";
import { NoodlesIcon } from "@/components/icons/noodles";
import { NotEqualIcon } from "@/components/icons/not-equal";
import { NoteIcon } from "@/components/icons/note";
import { NotebookIcon } from "@/components/icons/notebook";
import { NumberFieldIcon } from "@/components/icons/number-field";
import { NutIcon } from "@/components/icons/nut";
import { ObeliskIcon } from "@/components/icons/obelisk";
import { ObservatoryIcon } from "@/components/icons/observatory";
import { OctagonIcon } from "@/components/icons/octagon";
import { OctagonAlertIcon } from "@/components/icons/octagon-alert";
import { OctagonXIcon } from "@/components/icons/octagon-x";
import { OctopusIcon } from "@/components/icons/octopus";
import { OfficeChairIcon } from "@/components/icons/office-chair";
import { OilCanIcon } from "@/components/icons/oil-can";
import { OmegaIcon } from "@/components/icons/omega";
import { OnionIcon } from "@/components/icons/onion";
import { OrgChartIcon } from "@/components/icons/org-chart";
import { OrnamentIcon } from "@/components/icons/ornament";
import { OtpIcon } from "@/components/icons/otp";
import { OutdentIcon } from "@/components/icons/outdent";
import { OvenIcon } from "@/components/icons/oven";
import { OwlIcon } from "@/components/icons/owl";
import { PacifierIcon } from "@/components/icons/pacifier";
import { PackageIcon } from "@/components/icons/package";
import { PackageCheckIcon } from "@/components/icons/package-check";
import { PackageClockIcon } from "@/components/icons/package-clock";
import { PackageDownIcon } from "@/components/icons/package-down";
import { PackageHeartIcon } from "@/components/icons/package-heart";
import { PackageMinusIcon } from "@/components/icons/package-minus";
import { PackageOpenIcon } from "@/components/icons/package-open";
import { PackagePlusIcon } from "@/components/icons/package-plus";
import { PackageSearchIcon } from "@/components/icons/package-search";
import { PackageUpIcon } from "@/components/icons/package-up";
import { PackageXIcon } from "@/components/icons/package-x";
import { PaddingIcon } from "@/components/icons/padding";
import { PageBreakIcon } from "@/components/icons/page-break";
import { PagerIcon } from "@/components/icons/pager";
import { PaginationIcon } from "@/components/icons/pagination";
import { PagodaIcon } from "@/components/icons/pagoda";
import { PaintBucketIcon } from "@/components/icons/paint-bucket";
import { PaintRollerIcon } from "@/components/icons/paint-roller";
import { PaletteIcon } from "@/components/icons/palette";
import { PalletIcon } from "@/components/icons/pallet";
import { PalmTreeIcon } from "@/components/icons/palm-tree";
import { PancakesIcon } from "@/components/icons/pancakes";
import { PandaIcon } from "@/components/icons/panda";
import { PanelBottomIcon } from "@/components/icons/panel-bottom";
import { PanelLeftIcon } from "@/components/icons/panel-left";
import { PanelLeftCloseIcon } from "@/components/icons/panel-left-close";
import { PanelLeftOpenIcon } from "@/components/icons/panel-left-open";
import { PanelRightIcon } from "@/components/icons/panel-right";
import { PanelRightCloseIcon } from "@/components/icons/panel-right-close";
import { PanelRightOpenIcon } from "@/components/icons/panel-right-open";
import { PanelTopIcon } from "@/components/icons/panel-top";
import { PaperLanternIcon } from "@/components/icons/paper-lantern";
import { PaperclipIcon } from "@/components/icons/paperclip";
import { ParachuteIcon } from "@/components/icons/parachute";
import { ParcelLockerIcon } from "@/components/icons/parcel-locker";
import { ParkingIcon } from "@/components/icons/parking";
import { PartyHatIcon } from "@/components/icons/party-hat";
import { PartyPopperIcon } from "@/components/icons/party-popper";
import { PasskeyIcon } from "@/components/icons/passkey";
import { PassportIcon } from "@/components/icons/passport";
import { PasswordIcon } from "@/components/icons/password";
import { PauseIcon } from "@/components/icons/pause";
import { PawIcon } from "@/components/icons/paw";
import { PeachIcon } from "@/components/icons/peach";
import { PeanutIcon } from "@/components/icons/peanut";
import { PearIcon } from "@/components/icons/pear";
import { PeasIcon } from "@/components/icons/peas";
import { PenToolIcon } from "@/components/icons/pen-tool";
import { PencilIcon } from "@/components/icons/pencil";
import { PencilSparkleIcon } from "@/components/icons/pencil-sparkle";
import { PenguinIcon } from "@/components/icons/penguin";
import { PentagonIcon } from "@/components/icons/pentagon";
import { PercentIcon } from "@/components/icons/percent";
import { PerfumeIcon } from "@/components/icons/perfume";
import { PetBowlIcon } from "@/components/icons/pet-bowl";
import { PetriDishIcon } from "@/components/icons/petri-dish";
import { PhishingIcon } from "@/components/icons/phishing";
import { PhoneIcon } from "@/components/icons/phone";
import { PhoneCheckIcon } from "@/components/icons/phone-check";
import { PhoneForwardIcon } from "@/components/icons/phone-forward";
import { PhoneIncomingIcon } from "@/components/icons/phone-incoming";
import { PhoneOffIcon } from "@/components/icons/phone-off";
import { PhoneOutgoingIcon } from "@/components/icons/phone-outgoing";
import { PhonePlusIcon } from "@/components/icons/phone-plus";
import { PhoneXIcon } from "@/components/icons/phone-x";
import { PiIcon } from "@/components/icons/pi";
import { PianoIcon } from "@/components/icons/piano";
import { PickaxeIcon } from "@/components/icons/pickaxe";
import { PickupIcon } from "@/components/icons/pickup";
import { PictureInPictureIcon } from "@/components/icons/picture-in-picture";
import { PieIcon } from "@/components/icons/pie";
import { PieChartIcon } from "@/components/icons/pie-chart";
import { PigIcon } from "@/components/icons/pig";
import { PiggyBankIcon } from "@/components/icons/piggy-bank";
import { PilcrowIcon } from "@/components/icons/pilcrow";
import { PillIcon } from "@/components/icons/pill";
import { PillBottleIcon } from "@/components/icons/pill-bottle";
import { PillowIcon } from "@/components/icons/pillow";
import { PillsIcon } from "@/components/icons/pills";
import { PinIcon } from "@/components/icons/pin";
import { PineappleIcon } from "@/components/icons/pineapple";
import { PingPongIcon } from "@/components/icons/ping-pong";
import { PipeIcon } from "@/components/icons/pipe";
import { PipelineIcon } from "@/components/icons/pipeline";
import { PipetteIcon } from "@/components/icons/pipette";
import { PizzaIcon } from "@/components/icons/pizza";
import { PlaceSettingIcon } from "@/components/icons/place-setting";
import { PlaneIcon } from "@/components/icons/plane";
import { PlaneLandingIcon } from "@/components/icons/plane-landing";
import { PlaneTakeoffIcon } from "@/components/icons/plane-takeoff";
import { PlanetIcon } from "@/components/icons/planet";
import { PlantIcon } from "@/components/icons/plant";
import { PlayIcon } from "@/components/icons/play";
import { PlayingCardsIcon } from "@/components/icons/playing-cards";
import { PlugIcon } from "@/components/icons/plug";
import { PlugSparkleIcon } from "@/components/icons/plug-sparkle";
import { PlusIcon } from "@/components/icons/plus";
import { PodcastIcon } from "@/components/icons/podcast";
import { PodiumIcon } from "@/components/icons/podium";
import { PoliceBadgeIcon } from "@/components/icons/police-badge";
import { PopcornIcon } from "@/components/icons/popcorn";
import { PopsicleIcon } from "@/components/icons/popsicle";
import { PostageStampIcon } from "@/components/icons/postage-stamp";
import { PotatoIcon } from "@/components/icons/potato";
import { PotionIcon } from "@/components/icons/potion";
import { PowerIcon } from "@/components/icons/power";
import { PowerBankIcon } from "@/components/icons/power-bank";
import { PowerStripIcon } from "@/components/icons/power-strip";
import { PrescriptionIcon } from "@/components/icons/prescription";
import { PresentationIcon } from "@/components/icons/presentation";
import { PretzelIcon } from "@/components/icons/pretzel";
import { PrinterIcon } from "@/components/icons/printer";
import { Printer3dIcon } from "@/components/icons/printer-3d";
import { PrismIcon } from "@/components/icons/prism";
import { PrisonIcon } from "@/components/icons/prison";
import { Progress25Icon } from "@/components/icons/progress-25";
import { Progress50Icon } from "@/components/icons/progress-50";
import { Progress75Icon } from "@/components/icons/progress-75";
import { ProgressBarIcon } from "@/components/icons/progress-bar";
import { ProgressCheckIcon } from "@/components/icons/progress-check";
import { ProgressXIcon } from "@/components/icons/progress-x";
import { ProjectorIcon } from "@/components/icons/projector";
import { PromptIcon } from "@/components/icons/prompt";
import { ProtractorIcon } from "@/components/icons/protractor";
import { PunchClockIcon } from "@/components/icons/punch-clock";
import { PunchingBagIcon } from "@/components/icons/punching-bag";
import { PuzzleIcon } from "@/components/icons/puzzle";
import { PylonIcon } from "@/components/icons/pylon";
import { PyramidChartIcon } from "@/components/icons/pyramid-chart";
import { PyramidsIcon } from "@/components/icons/pyramids";
import { QrCodeIcon } from "@/components/icons/qr-code";
import { QueueIcon } from "@/components/icons/queue";
import { QuizIcon } from "@/components/icons/quiz";
import { QuoteIcon } from "@/components/icons/quote";
import { RabbitIcon } from "@/components/icons/rabbit";
import { RacingHelmetIcon } from "@/components/icons/racing-helmet";
import { RadarChartIcon } from "@/components/icons/radar-chart";
import { RadialChartIcon } from "@/components/icons/radial-chart";
import { RadiationIcon } from "@/components/icons/radiation";
import { RadiatorIcon } from "@/components/icons/radiator";
import { RadioIcon } from "@/components/icons/radio";
import { RadioButtonIcon } from "@/components/icons/radio-button";
import { RadioTowerIcon } from "@/components/icons/radio-tower";
import { RainbowIcon } from "@/components/icons/rainbow";
import { RamIcon } from "@/components/icons/ram";
import { RamadanLanternIcon } from "@/components/icons/ramadan-lantern";
import { RatingIcon } from "@/components/icons/rating";
import { RazorIcon } from "@/components/icons/razor";
import { ReceiptIcon } from "@/components/icons/receipt";
import { ReceiptCheckIcon } from "@/components/icons/receipt-check";
import { ReceiptDollarIcon } from "@/components/icons/receipt-dollar";
import { ReceiptPercentIcon } from "@/components/icons/receipt-percent";
import { ReceiptXIcon } from "@/components/icons/receipt-x";
import { RecycleIcon } from "@/components/icons/recycle";
import { RedoIcon } from "@/components/icons/redo";
import { RefreshCwIcon } from "@/components/icons/refresh-cw";
import { RefrigeratorIcon } from "@/components/icons/refrigerator";
import { RegexIcon } from "@/components/icons/regex";
import { RegisteredIcon } from "@/components/icons/registered";
import { RemoteControlIcon } from "@/components/icons/remote-control";
import { RepeatIcon } from "@/components/icons/repeat";
import { RepeatOneIcon } from "@/components/icons/repeat-one";
import { ReplyIcon } from "@/components/icons/reply";
import { ReplyAllIcon } from "@/components/icons/reply-all";
import { ResistorIcon } from "@/components/icons/resistor";
import { RestaurantTableIcon } from "@/components/icons/restaurant-table";
import { RewindIcon } from "@/components/icons/rewind";
import { RiceBowlIcon } from "@/components/icons/rice-bowl";
import { RingIcon } from "@/components/icons/ring";
import { RoadIcon } from "@/components/icons/road";
import { RobotArmIcon } from "@/components/icons/robot-arm";
import { RocketIcon } from "@/components/icons/rocket";
import { RollerSkateIcon } from "@/components/icons/roller-skate";
import { RollingPinIcon } from "@/components/icons/rolling-pin";
import { RotateCcwIcon } from "@/components/icons/rotate-ccw";
import { RotateCwIcon } from "@/components/icons/rotate-cw";
import { RouteIcon } from "@/components/icons/route";
import { RouterIcon } from "@/components/icons/router";
import { RowDeleteIcon } from "@/components/icons/row-delete";
import { RowInsertBottomIcon } from "@/components/icons/row-insert-bottom";
import { RowInsertTopIcon } from "@/components/icons/row-insert-top";
import { RowsIcon } from "@/components/icons/rows";
import { RssIcon } from "@/components/icons/rss";
import { RubberDuckIcon } from "@/components/icons/rubber-duck";
import { RugbyBallIcon } from "@/components/icons/rugby-ball";
import { RulerIcon } from "@/components/icons/ruler";
import { RunnerIcon } from "@/components/icons/runner";
import { SafetyVestIcon } from "@/components/icons/safety-vest";
import { SailboatIcon } from "@/components/icons/sailboat";
import { SaladIcon } from "@/components/icons/salad";
import { SaltIcon } from "@/components/icons/salt";
import { SandwichIcon } from "@/components/icons/sandwich";
import { SantaHatIcon } from "@/components/icons/santa-hat";
import { SatelliteIcon } from "@/components/icons/satellite";
import { SatelliteDishIcon } from "@/components/icons/satellite-dish";
import { SauceBottleIcon } from "@/components/icons/sauce-bottle";
import { SaucepanIcon } from "@/components/icons/saucepan";
import { SausageIcon } from "@/components/icons/sausage";
import { SaveIcon } from "@/components/icons/save";
import { SawIcon } from "@/components/icons/saw";
import { ScaleIcon } from "@/components/icons/scale";
import { ScanIcon } from "@/components/icons/scan";
import { ScanFaceIcon } from "@/components/icons/scan-face";
import { ScannerIcon } from "@/components/icons/scanner";
import { ScatterChartIcon } from "@/components/icons/scatter-chart";
import { ScheduleIcon } from "@/components/icons/schedule";
import { SchoolIcon } from "@/components/icons/school";
import { SchoolLockerIcon } from "@/components/icons/school-locker";
import { ScissorsIcon } from "@/components/icons/scissors";
import { ScooterIcon } from "@/components/icons/scooter";
import { ScoreboardIcon } from "@/components/icons/scoreboard";
import { ScreenMirrorIcon } from "@/components/icons/screen-mirror";
import { ScreenShareIcon } from "@/components/icons/screen-share";
import { ScrewIcon } from "@/components/icons/screw";
import { ScrewdriverIcon } from "@/components/icons/screwdriver";
import { ScrollIcon } from "@/components/icons/scroll";
import { SdCardIcon } from "@/components/icons/sd-card";
import { SearchIcon } from "@/components/icons/search";
import { SearchCheckIcon } from "@/components/icons/search-check";
import { SearchSparkleIcon } from "@/components/icons/search-sparkle";
import { SearchXIcon } from "@/components/icons/search-x";
import { SendIcon } from "@/components/icons/send";
import { SeparatorIcon } from "@/components/icons/separator";
import { ServerIcon } from "@/components/icons/server";
import { ServerCheckIcon } from "@/components/icons/server-check";
import { ServerPlusIcon } from "@/components/icons/server-plus";
import { ServerRackIcon } from "@/components/icons/server-rack";
import { ServerUpIcon } from "@/components/icons/server-up";
import { ServerXIcon } from "@/components/icons/server-x";
import { ServiceBellIcon } from "@/components/icons/service-bell";
import { SetSquareIcon } from "@/components/icons/set-square";
import { SettingsIcon } from "@/components/icons/settings";
import { SewingMachineIcon } from "@/components/icons/sewing-machine";
import { ShapesIcon } from "@/components/icons/shapes";
import { ShareIcon } from "@/components/icons/share";
import { SharkIcon } from "@/components/icons/shark";
import { SheepIcon } from "@/components/icons/sheep";
import { ShellIcon } from "@/components/icons/shell";
import { ShieldIcon } from "@/components/icons/shield";
import { ShieldAlertIcon } from "@/components/icons/shield-alert";
import { ShieldBanIcon } from "@/components/icons/shield-ban";
import { ShieldCodeIcon } from "@/components/icons/shield-code";
import { ShieldHalfIcon } from "@/components/icons/shield-half";
import { ShieldHeartIcon } from "@/components/icons/shield-heart";
import { ShieldKeyIcon } from "@/components/icons/shield-key";
import { ShieldLockIcon } from "@/components/icons/shield-lock";
import { ShieldMinusIcon } from "@/components/icons/shield-minus";
import { ShieldOffIcon } from "@/components/icons/shield-off";
import { ShieldPlusIcon } from "@/components/icons/shield-plus";
import { ShieldQuestionIcon } from "@/components/icons/shield-question";
import { ShieldStarIcon } from "@/components/icons/shield-star";
import { ShieldUserIcon } from "@/components/icons/shield-user";
import { ShieldXIcon } from "@/components/icons/shield-x";
import { ShieldZapIcon } from "@/components/icons/shield-zap";
import { ShipIcon } from "@/components/icons/ship";
import { ShirtIcon } from "@/components/icons/shirt";
import { ShootingStarIcon } from "@/components/icons/shooting-star";
import { ShoppingBagIcon } from "@/components/icons/shopping-bag";
import { ShoppingCartIcon } from "@/components/icons/shopping-cart";
import { ShortcutIcon } from "@/components/icons/shortcut";
import { ShortsIcon } from "@/components/icons/shorts";
import { ShovelIcon } from "@/components/icons/shovel";
import { ShowerIcon } from "@/components/icons/shower";
import { ShrineGateIcon } from "@/components/icons/shrine-gate";
import { ShrinkIcon } from "@/components/icons/shrink";
import { ShuffleIcon } from "@/components/icons/shuffle";
import { SigmaIcon } from "@/components/icons/sigma";
import { SignalIcon } from "@/components/icons/signal";
import { SignalLowIcon } from "@/components/icons/signal-low";
import { SignalMediumIcon } from "@/components/icons/signal-medium";
import { SignalOffIcon } from "@/components/icons/signal-off";
import { SignatureIcon } from "@/components/icons/signature";
import { SignpostIcon } from "@/components/icons/signpost";
import { SimCardIcon } from "@/components/icons/sim-card";
import { SineWaveIcon } from "@/components/icons/sine-wave";
import { SirenIcon } from "@/components/icons/siren";
import { SkateboardIcon } from "@/components/icons/skateboard";
import { SkeletonIcon } from "@/components/icons/skeleton";
import { SkipBackIcon } from "@/components/icons/skip-back";
import { SkipForwardIcon } from "@/components/icons/skip-forward";
import { SkirtIcon } from "@/components/icons/skirt";
import { SkullIcon } from "@/components/icons/skull";
import { SkyscraperIcon } from "@/components/icons/skyscraper";
import { SleepIcon } from "@/components/icons/sleep";
import { SleepingBagIcon } from "@/components/icons/sleeping-bag";
import { SleepyIcon } from "@/components/icons/sleepy";
import { SliderIcon } from "@/components/icons/slider";
import { SlidersIcon } from "@/components/icons/sliders";
import { SlotMachineIcon } from "@/components/icons/slot-machine";
import { SmartWatchIcon } from "@/components/icons/smart-watch";
import { SmartphoneIcon } from "@/components/icons/smartphone";
import { SmartphoneChargingIcon } from "@/components/icons/smartphone-charging";
import { SmartphoneCheckIcon } from "@/components/icons/smartphone-check";
import { SmartphoneDownIcon } from "@/components/icons/smartphone-down";
import { SmartphoneLockIcon } from "@/components/icons/smartphone-lock";
import { SmartphoneNfcIcon } from "@/components/icons/smartphone-nfc";
import { SmartphonePlusIcon } from "@/components/icons/smartphone-plus";
import { SmartphoneVibrateIcon } from "@/components/icons/smartphone-vibrate";
import { SmartphoneXIcon } from "@/components/icons/smartphone-x";
import { SmileIcon } from "@/components/icons/smile";
import { SmokeDetectorIcon } from "@/components/icons/smoke-detector";
import { SnailIcon } from "@/components/icons/snail";
import { SneakerIcon } from "@/components/icons/sneaker";
import { SnorkelIcon } from "@/components/icons/snorkel";
import { SnowboardIcon } from "@/components/icons/snowboard";
import { SnowflakeIcon } from "@/components/icons/snowflake";
import { SnowmanIcon } from "@/components/icons/snowman";
import { SoapIcon } from "@/components/icons/soap";
import { SoccerBallIcon } from "@/components/icons/soccer-ball";
import { SockIcon } from "@/components/icons/sock";
import { SocketIcon } from "@/components/icons/socket";
import { SodaIcon } from "@/components/icons/soda";
import { SofaIcon } from "@/components/icons/sofa";
import { SolarPanelIcon } from "@/components/icons/solar-panel";
import { SolarSystemIcon } from "@/components/icons/solar-system";
import { SortAlphabeticalIcon } from "@/components/icons/sort-alphabetical";
import { SortAscendingIcon } from "@/components/icons/sort-ascending";
import { SortDescendingIcon } from "@/components/icons/sort-descending";
import { SortNumericIcon } from "@/components/icons/sort-numeric";
import { SoupIcon } from "@/components/icons/soup";
import { SpaceStationIcon } from "@/components/icons/space-station";
import { SpadeIcon } from "@/components/icons/spade";
import { SparkleIcon } from "@/components/icons/sparkle";
import { SparklesIcon } from "@/components/icons/sparkles";
import { SpatulaIcon } from "@/components/icons/spatula";
import { SpeakerIcon } from "@/components/icons/speaker";
import { SpeedboatIcon } from "@/components/icons/speedboat";
import { SpellCheckIcon } from "@/components/icons/spell-check";
import { SpiderIcon } from "@/components/icons/spider";
import { SpinnerIcon } from "@/components/icons/spinner";
import { SpinningTopIcon } from "@/components/icons/spinning-top";
import { SplineChartIcon } from "@/components/icons/spline-chart";
import { SplitIcon } from "@/components/icons/split";
import { SplitViewIcon } from "@/components/icons/split-view";
import { SpongeIcon } from "@/components/icons/sponge";
import { SpoonIcon } from "@/components/icons/spoon";
import { SprayBottleIcon } from "@/components/icons/spray-bottle";
import { SproutIcon } from "@/components/icons/sprout";
import { SquareIcon } from "@/components/icons/square";
import { SquareCheckIcon } from "@/components/icons/square-check";
import { SquareCodeIcon } from "@/components/icons/square-code";
import { SquareMinusIcon } from "@/components/icons/square-minus";
import { SquarePenIcon } from "@/components/icons/square-pen";
import { SquarePlusIcon } from "@/components/icons/square-plus";
import { SquareSparkleIcon } from "@/components/icons/square-sparkle";
import { SquareWaveIcon } from "@/components/icons/square-wave";
import { SquareXIcon } from "@/components/icons/square-x";
import { StairsIcon } from "@/components/icons/stairs";
import { StampIcon } from "@/components/icons/stamp";
import { StaplerIcon } from "@/components/icons/stapler";
import { StarIcon } from "@/components/icons/star";
import { StarHalfIcon } from "@/components/icons/star-half";
import { StarOffIcon } from "@/components/icons/star-off";
import { StarfishIcon } from "@/components/icons/starfish";
import { StatusAwayIcon } from "@/components/icons/status-away";
import { StatusBusyIcon } from "@/components/icons/status-busy";
import { StatusOfflineIcon } from "@/components/icons/status-offline";
import { StatusOnlineIcon } from "@/components/icons/status-online";
import { SteakIcon } from "@/components/icons/steak";
import { SteeringWheelIcon } from "@/components/icons/steering-wheel";
import { StepChartIcon } from "@/components/icons/step-chart";
import { StepIntoIcon } from "@/components/icons/step-into";
import { StepOutIcon } from "@/components/icons/step-out";
import { StepOverIcon } from "@/components/icons/step-over";
import { StethoscopeIcon } from "@/components/icons/stethoscope";
import { StiltHouseIcon } from "@/components/icons/stilt-house";
import { StockingIcon } from "@/components/icons/stocking";
import { StomachIcon } from "@/components/icons/stomach";
import { StoolIcon } from "@/components/icons/stool";
import { StopwatchIcon } from "@/components/icons/stopwatch";
import { StoreIcon } from "@/components/icons/store";
import { StrawberryIcon } from "@/components/icons/strawberry";
import { StretcherIcon } from "@/components/icons/stretcher";
import { StrikethroughIcon } from "@/components/icons/strikethrough";
import { StrollerIcon } from "@/components/icons/stroller";
import { StudentIcon } from "@/components/icons/student";
import { SubmarineIcon } from "@/components/icons/submarine";
import { SubscriptIcon } from "@/components/icons/subscript";
import { SunIcon } from "@/components/icons/sun";
import { SunHatIcon } from "@/components/icons/sun-hat";
import { SunflowerIcon } from "@/components/icons/sunflower";
import { SunglassesIcon } from "@/components/icons/sunglasses";
import { SunriseIcon } from "@/components/icons/sunrise";
import { SunsetIcon } from "@/components/icons/sunset";
import { SuperscriptIcon } from "@/components/icons/superscript";
import { SupportAgentIcon } from "@/components/icons/support-agent";
import { SurfboardIcon } from "@/components/icons/surfboard";
import { SurprisedIcon } from "@/components/icons/surprised";
import { SushiIcon } from "@/components/icons/sushi";
import { SwatchBookIcon } from "@/components/icons/swatch-book";
import { SwimmerIcon } from "@/components/icons/swimmer";
import { SwimmingIcon } from "@/components/icons/swimming";
import { SwimmingPoolIcon } from "@/components/icons/swimming-pool";
import { SwordIcon } from "@/components/icons/sword";
import { SynthesizerIcon } from "@/components/icons/synthesizer";
import { SyringeIcon } from "@/components/icons/syringe";
import { TableIcon } from "@/components/icons/table";
import { TableHeaderIcon } from "@/components/icons/table-header";
import { TableOfContentsIcon } from "@/components/icons/table-of-contents";
import { TabletIcon } from "@/components/icons/tablet";
import { TabletSmartphoneIcon } from "@/components/icons/tablet-smartphone";
import { TabsIcon } from "@/components/icons/tabs";
import { TacoIcon } from "@/components/icons/taco";
import { TagIcon } from "@/components/icons/tag";
import { TagsIcon } from "@/components/icons/tags";
import { TambourineIcon } from "@/components/icons/tambourine";
import { TapeMeasureIcon } from "@/components/icons/tape-measure";
import { TargetIcon } from "@/components/icons/target";
import { TaxiIcon } from "@/components/icons/taxi";
import { TeaIcon } from "@/components/icons/tea";
import { TeacherIcon } from "@/components/icons/teacher";
import { TeapotIcon } from "@/components/icons/teapot";
import { TeddyBearIcon } from "@/components/icons/teddy-bear";
import { TelescopeIcon } from "@/components/icons/telescope";
import { TennisIcon } from "@/components/icons/tennis";
import { TentIcon } from "@/components/icons/tent";
import { TerminalIcon } from "@/components/icons/terminal";
import { TerminalSparkleIcon } from "@/components/icons/terminal-sparkle";
import { TestKitIcon } from "@/components/icons/test-kit";
import { TestTubeIcon } from "@/components/icons/test-tube";
import { TextColorIcon } from "@/components/icons/text-color";
import { TextColumnsIcon } from "@/components/icons/text-columns";
import { TextCursorIcon } from "@/components/icons/text-cursor";
import { TextFieldIcon } from "@/components/icons/text-field";
import { TextLeftToRightIcon } from "@/components/icons/text-left-to-right";
import { TextRightToLeftIcon } from "@/components/icons/text-right-to-left";
import { TextSearchIcon } from "@/components/icons/text-search";
import { TextSizeIcon } from "@/components/icons/text-size";
import { TextSparkleIcon } from "@/components/icons/text-sparkle";
import { TextWrapIcon } from "@/components/icons/text-wrap";
import { TheaterIcon } from "@/components/icons/theater";
import { ThermometerIcon } from "@/components/icons/thermometer";
import { ThermostatIcon } from "@/components/icons/thermostat";
import { ThisSideUpIcon } from "@/components/icons/this-side-up";
import { ThoughtBubbleIcon } from "@/components/icons/thought-bubble";
import { ThreadIcon } from "@/components/icons/thread";
import { ThumbsDownIcon } from "@/components/icons/thumbs-down";
import { ThumbsUpIcon } from "@/components/icons/thumbs-up";
import { TicketIcon } from "@/components/icons/ticket";
import { TicketCheckIcon } from "@/components/icons/ticket-check";
import { TicketPercentIcon } from "@/components/icons/ticket-percent";
import { TicketPlusIcon } from "@/components/icons/ticket-plus";
import { TicketXIcon } from "@/components/icons/ticket-x";
import { TieIcon } from "@/components/icons/tie";
import { TigerIcon } from "@/components/icons/tiger";
import { TimeBackIcon } from "@/components/icons/time-back";
import { TimeForwardIcon } from "@/components/icons/time-forward";
import { TimeZoneIcon } from "@/components/icons/time-zone";
import { TimelineIcon } from "@/components/icons/timeline";
import { TimerIcon } from "@/components/icons/timer";
import { TimerOffIcon } from "@/components/icons/timer-off";
import { TipJarIcon } from "@/components/icons/tip-jar";
import { TireIcon } from "@/components/icons/tire";
import { ToastIcon } from "@/components/icons/toast";
import { ToggleOffIcon } from "@/components/icons/toggle-off";
import { ToggleOnIcon } from "@/components/icons/toggle-on";
import { ToiletIcon } from "@/components/icons/toilet";
import { TokenIcon } from "@/components/icons/token";
import { TomatoIcon } from "@/components/icons/tomato";
import { TongueOutIcon } from "@/components/icons/tongue-out";
import { ToolboxIcon } from "@/components/icons/toolbox";
import { TooltipIcon } from "@/components/icons/tooltip";
import { ToothIcon } from "@/components/icons/tooth";
import { ToothbrushIcon } from "@/components/icons/toothbrush";
import { TopHatIcon } from "@/components/icons/top-hat";
import { TornadoIcon } from "@/components/icons/tornado";
import { ToyBrickIcon } from "@/components/icons/toy-brick";
import { TrackpadIcon } from "@/components/icons/trackpad";
import { TractorIcon } from "@/components/icons/tractor";
import { TrademarkIcon } from "@/components/icons/trademark";
import { TrafficConeIcon } from "@/components/icons/traffic-cone";
import { TrafficLightIcon } from "@/components/icons/traffic-light";
import { TrainIcon } from "@/components/icons/train";
import { TramIcon } from "@/components/icons/tram";
import { TrashIcon } from "@/components/icons/trash";
import { TrashCanIcon } from "@/components/icons/trash-can";
import { TreadmillIcon } from "@/components/icons/treadmill";
import { TreasureChestIcon } from "@/components/icons/treasure-chest";
import { TreasureMapIcon } from "@/components/icons/treasure-map";
import { TreeIcon } from "@/components/icons/tree";
import { TreePineIcon } from "@/components/icons/tree-pine";
import { TreemapIcon } from "@/components/icons/treemap";
import { TrendingDownIcon } from "@/components/icons/trending-down";
import { TrendingUpIcon } from "@/components/icons/trending-up";
import { TriangleIcon } from "@/components/icons/triangle";
import { TriangleAlertIcon } from "@/components/icons/triangle-alert";
import { TripodIcon } from "@/components/icons/tripod";
import { TriumphalArchIcon } from "@/components/icons/triumphal-arch";
import { TrophyIcon } from "@/components/icons/trophy";
import { TrousersIcon } from "@/components/icons/trousers";
import { TrowelIcon } from "@/components/icons/trowel";
import { TruckIcon } from "@/components/icons/truck";
import { TruckCheckIcon } from "@/components/icons/truck-check";
import { TruckClockIcon } from "@/components/icons/truck-clock";
import { TruckFastIcon } from "@/components/icons/truck-fast";
import { TruckReturnIcon } from "@/components/icons/truck-return";
import { TruckXIcon } from "@/components/icons/truck-x";
import { TrumpetIcon } from "@/components/icons/trumpet";
import { TulipIcon } from "@/components/icons/tulip";
import { TuningForkIcon } from "@/components/icons/tuning-fork";
import { TurntableIcon } from "@/components/icons/turntable";
import { TurtleIcon } from "@/components/icons/turtle";
import { TvIcon } from "@/components/icons/tv";
import { TvTowerIcon } from "@/components/icons/tv-tower";
import { TwoFactorIcon } from "@/components/icons/two-factor";
import { TypeIcon } from "@/components/icons/type";
import { UTurnLeftIcon } from "@/components/icons/u-turn-left";
import { UTurnRightIcon } from "@/components/icons/u-turn-right";
import { UfoIcon } from "@/components/icons/ufo";
import { UmbrellaIcon } from "@/components/icons/umbrella";
import { UnderlineIcon } from "@/components/icons/underline";
import { UndoIcon } from "@/components/icons/undo";
import { UnfoldVerticalIcon } from "@/components/icons/unfold-vertical";
import { UploadIcon } from "@/components/icons/upload";
import { UppercaseIcon } from "@/components/icons/uppercase";
import { UsbIcon } from "@/components/icons/usb";
import { UsbCIcon } from "@/components/icons/usb-c";
import { UserIcon } from "@/components/icons/user";
import { UserCheckIcon } from "@/components/icons/user-check";
import { UserClockIcon } from "@/components/icons/user-clock";
import { UserDownIcon } from "@/components/icons/user-down";
import { UserHeartIcon } from "@/components/icons/user-heart";
import { UserLockIcon } from "@/components/icons/user-lock";
import { UserMinusIcon } from "@/components/icons/user-minus";
import { UserPenIcon } from "@/components/icons/user-pen";
import { UserPlusIcon } from "@/components/icons/user-plus";
import { UserQuestionIcon } from "@/components/icons/user-question";
import { UserSearchIcon } from "@/components/icons/user-search";
import { UserSparkleIcon } from "@/components/icons/user-sparkle";
import { UserStarIcon } from "@/components/icons/user-star";
import { UserSwitchIcon } from "@/components/icons/user-switch";
import { UserTieIcon } from "@/components/icons/user-tie";
import { UserUpIcon } from "@/components/icons/user-up";
import { UserVoiceIcon } from "@/components/icons/user-voice";
import { UserXIcon } from "@/components/icons/user-x";
import { UsersIcon } from "@/components/icons/users";
import { UtensilsIcon } from "@/components/icons/utensils";
import { VaccineIcon } from "@/components/icons/vaccine";
import { VacuumIcon } from "@/components/icons/vacuum";
import { VanIcon } from "@/components/icons/van";
import { VariableIcon } from "@/components/icons/variable";
import { VaultIcon } from "@/components/icons/vault";
import { VennDiagramIcon } from "@/components/icons/venn-diagram";
import { VideoIcon } from "@/components/icons/video";
import { VideoOffIcon } from "@/components/icons/video-off";
import { VideoPortIcon } from "@/components/icons/video-port";
import { VideoSparkleIcon } from "@/components/icons/video-sparkle";
import { VinylIcon } from "@/components/icons/vinyl";
import { ViolinIcon } from "@/components/icons/violin";
import { VirusIcon } from "@/components/icons/virus";
import { VoicemailIcon } from "@/components/icons/voicemail";
import { VolcanoIcon } from "@/components/icons/volcano";
import { VolleyballIcon } from "@/components/icons/volleyball";
import { VolumeIcon } from "@/components/icons/volume";
import { VolumeOffIcon } from "@/components/icons/volume-off";
import { VpnIcon } from "@/components/icons/vpn";
import { VrHeadsetIcon } from "@/components/icons/vr-headset";
import { WaffleIcon } from "@/components/icons/waffle";
import { WalkieTalkieIcon } from "@/components/icons/walkie-talkie";
import { WalkingIcon } from "@/components/icons/walking";
import { WalletIcon } from "@/components/icons/wallet";
import { WandIcon } from "@/components/icons/wand";
import { WardrobeIcon } from "@/components/icons/wardrobe";
import { WarehouseIcon } from "@/components/icons/warehouse";
import { WashingMachineIcon } from "@/components/icons/washing-machine";
import { WatchIcon } from "@/components/icons/watch";
import { WaterGlassIcon } from "@/components/icons/water-glass";
import { WaterfallChartIcon } from "@/components/icons/waterfall-chart";
import { WateringCanIcon } from "@/components/icons/watering-can";
import { WatermelonIcon } from "@/components/icons/watermelon";
import { WaveIcon } from "@/components/icons/wave";
import { WavesIcon } from "@/components/icons/waves";
import { WebcamIcon } from "@/components/icons/webcam";
import { WebhookIcon } from "@/components/icons/webhook";
import { WeddingRingsIcon } from "@/components/icons/wedding-rings";
import { WeldingMaskIcon } from "@/components/icons/welding-mask";
import { WhaleIcon } from "@/components/icons/whale";
import { WheatIcon } from "@/components/icons/wheat";
import { WheelbarrowIcon } from "@/components/icons/wheelbarrow";
import { WheelchairIcon } from "@/components/icons/wheelchair";
import { WhiskIcon } from "@/components/icons/whisk";
import { WhiskyIcon } from "@/components/icons/whisky";
import { WhistleIcon } from "@/components/icons/whistle";
import { WhiteboardIcon } from "@/components/icons/whiteboard";
import { WifiIcon } from "@/components/icons/wifi";
import { WifiCheckIcon } from "@/components/icons/wifi-check";
import { WifiLowIcon } from "@/components/icons/wifi-low";
import { WifiOffIcon } from "@/components/icons/wifi-off";
import { WifiXIcon } from "@/components/icons/wifi-x";
import { WindIcon } from "@/components/icons/wind";
import { WindTurbineIcon } from "@/components/icons/wind-turbine";
import { WindmillIcon } from "@/components/icons/windmill";
import { WindowIcon } from "@/components/icons/window";
import { WindowCheckIcon } from "@/components/icons/window-check";
import { WindowCodeIcon } from "@/components/icons/window-code";
import { WindowPlusIcon } from "@/components/icons/window-plus";
import { WindowSearchIcon } from "@/components/icons/window-search";
import { WindowXIcon } from "@/components/icons/window-x";
import { WineIcon } from "@/components/icons/wine";
import { WinkIcon } from "@/components/icons/wink";
import { WireframeIcon } from "@/components/icons/wireframe";
import { WitchHatIcon } from "@/components/icons/witch-hat";
import { WorkflowIcon } from "@/components/icons/workflow";
import { WrapLeftIcon } from "@/components/icons/wrap-left";
import { WrapRightIcon } from "@/components/icons/wrap-right";
import { WreathIcon } from "@/components/icons/wreath";
import { WrenchIcon } from "@/components/icons/wrench";
import { XIcon } from "@/components/icons/x";
import { XRayIcon } from "@/components/icons/x-ray";
import { YoYoIcon } from "@/components/icons/yo-yo";
import { YogaMatIcon } from "@/components/icons/yoga-mat";
import { ZapIcon } from "@/components/icons/zap";
import { ZapOffIcon } from "@/components/icons/zap-off";
import { ZoomInIcon } from "@/components/icons/zoom-in";
import { ZoomOutIcon } from "@/components/icons/zoom-out";
import type { IconProps } from "@/components/icons/icon";
import type { IconName } from "@/lib/icons";

export const DRAWINGS: Record<IconName, ComponentType<IconProps>> = {
  "ab-test": AbTestIcon,
  abacus: AbacusIcon,
  activity: ActivityIcon,
  ad: AdIcon,
  "air-conditioner": AirConditionerIcon,
  airport: AirportIcon,
  "alarm-clock": AlarmClockIcon,
  "alarm-panel": AlarmPanelIcon,
  alien: AlienIcon,
  "align-bottom": AlignBottomIcon,
  "align-center": AlignCenterIcon,
  "align-justify": AlignJustifyIcon,
  "align-left": AlignLeftIcon,
  "align-middle": AlignMiddleIcon,
  "align-objects-bottom": AlignObjectsBottomIcon,
  "align-objects-center": AlignObjectsCenterIcon,
  "align-objects-left": AlignObjectsLeftIcon,
  "align-objects-middle": AlignObjectsMiddleIcon,
  "align-objects-right": AlignObjectsRightIcon,
  "align-objects-top": AlignObjectsTopIcon,
  "align-right": AlignRightIcon,
  "align-top": AlignTopIcon,
  alphabet: AlphabetIcon,
  ambulance: AmbulanceIcon,
  "american-football": AmericanFootballIcon,
  ampersand: AmpersandIcon,
  amplifier: AmplifierIcon,
  anchor: AnchorIcon,
  angry: AngryIcon,
  ant: AntIcon,
  apartment: ApartmentIcon,
  aperture: ApertureIcon,
  api: ApiIcon,
  "app-window": AppWindowIcon,
  apple: AppleIcon,
  arcade: ArcadeIcon,
  archive: ArchiveIcon,
  "area-chart": AreaChartIcon,
  armchair: ArmchairIcon,
  array: ArrayIcon,
  "arrow-big-down": ArrowBigDownIcon,
  "arrow-big-left": ArrowBigLeftIcon,
  "arrow-big-right": ArrowBigRightIcon,
  "arrow-big-up": ArrowBigUpIcon,
  "arrow-bounce": ArrowBounceIcon,
  "arrow-down": ArrowDownIcon,
  "arrow-down-left": ArrowDownLeftIcon,
  "arrow-down-right": ArrowDownRightIcon,
  "arrow-down-to-line": ArrowDownToLineIcon,
  "arrow-left": ArrowLeftIcon,
  "arrow-left-right": ArrowLeftRightIcon,
  "arrow-left-to-line": ArrowLeftToLineIcon,
  "arrow-loop": ArrowLoopIcon,
  "arrow-right": ArrowRightIcon,
  "arrow-right-to-line": ArrowRightToLineIcon,
  "arrow-up": ArrowUpIcon,
  "arrow-up-down": ArrowUpDownIcon,
  "arrow-up-left": ArrowUpLeftIcon,
  "arrow-up-right": ArrowUpRightIcon,
  "arrow-up-to-line": ArrowUpToLineIcon,
  "arrow-zigzag": ArrowZigzagIcon,
  artboard: ArtboardIcon,
  "aspect-ratio": AspectRatioIcon,
  asterisk: AsteriskIcon,
  astronaut: AstronautIcon,
  "at-sign": AtSignIcon,
  atm: AtmIcon,
  atom: AtomIcon,
  audience: AudienceIcon,
  "audio-lines": AudioLinesIcon,
  avocado: AvocadoIcon,
  award: AwardIcon,
  axe: AxeIcon,
  baby: BabyIcon,
  "baby-bottle": BabyBottleIcon,
  backpack: BackpackIcon,
  bacteria: BacteriaIcon,
  "badge-alert": BadgeAlertIcon,
  "badge-check": BadgeCheckIcon,
  "badge-info": BadgeInfoIcon,
  "badge-percent": BadgePercentIcon,
  "badge-plus": BadgePlusIcon,
  "badge-question": BadgeQuestionIcon,
  "badge-star": BadgeStarIcon,
  "badge-x": BadgeXIcon,
  badminton: BadmintonIcon,
  "bag-check": BagCheckIcon,
  "bag-heart": BagHeartIcon,
  "bag-plus": BagPlusIcon,
  balloon: BalloonIcon,
  "ballot-box": BallotBoxIcon,
  ban: BanIcon,
  banana: BananaIcon,
  bandage: BandageIcon,
  banknote: BanknoteIcon,
  "banknote-down": BanknoteDownIcon,
  "banknote-up": BanknoteUpIcon,
  "bar-chart": BarChartIcon,
  "bar-chart-growth": BarChartGrowthIcon,
  "bar-chart-horizontal": BarChartHorizontalIcon,
  "bar-chart-stacked": BarChartStackedIcon,
  barcode: BarcodeIcon,
  barrier: BarrierIcon,
  baseball: BaseballIcon,
  "baseball-bat": BaseballBatIcon,
  basket: BasketIcon,
  basketball: BasketballIcon,
  "basketball-hoop": BasketballHoopIcon,
  bat: BatIcon,
  "bat-animal": BatAnimalIcon,
  "bathroom-scale": BathroomScaleIcon,
  bathtub: BathtubIcon,
  battery: BatteryIcon,
  "battery-alert": BatteryAlertIcon,
  "battery-cell": BatteryCellIcon,
  "battery-charging": BatteryChargingIcon,
  "battery-full": BatteryFullIcon,
  "battery-low": BatteryLowIcon,
  "battery-medium": BatteryMediumIcon,
  "battery-plus": BatteryPlusIcon,
  beach: BeachIcon,
  beaker: BeakerIcon,
  beanie: BeanieIcon,
  bear: BearIcon,
  bed: BedIcon,
  bee: BeeIcon,
  beer: BeerIcon,
  bell: BellIcon,
  "bell-check": BellCheckIcon,
  "bell-curve": BellCurveIcon,
  "bell-off": BellOffIcon,
  "bell-pepper": BellPepperIcon,
  "bell-plus": BellPlusIcon,
  "bell-ring": BellRingIcon,
  "bell-snooze": BellSnoozeIcon,
  belt: BeltIcon,
  bench: BenchIcon,
  bento: BentoIcon,
  bezier: BezierIcon,
  bike: BikeIcon,
  billboard: BillboardIcon,
  billiards: BilliardsIcon,
  binary: BinaryIcon,
  binder: BinderIcon,
  binoculars: BinocularsIcon,
  bird: BirdIcon,
  birdhouse: BirdhouseIcon,
  bitcoin: BitcoinIcon,
  "black-belt": BlackBeltIcon,
  "black-hole": BlackHoleIcon,
  blackboard: BlackboardIcon,
  blend: BlendIcon,
  blender: BlenderIcon,
  blocks: BlocksIcon,
  "blood-bag": BloodBagIcon,
  "blood-pressure": BloodPressureIcon,
  blueberry: BlueberryIcon,
  bluetooth: BluetoothIcon,
  "bluetooth-connected": BluetoothConnectedIcon,
  "bluetooth-off": BluetoothOffIcon,
  "boarding-pass": BoardingPassIcon,
  bold: BoldIcon,
  "bolt-tool": BoltToolIcon,
  bomb: BombIcon,
  bone: BoneIcon,
  book: BookIcon,
  "book-check": BookCheckIcon,
  "book-heart": BookHeartIcon,
  "book-open": BookOpenIcon,
  "book-plus": BookPlusIcon,
  "book-search": BookSearchIcon,
  "book-text": BookTextIcon,
  "book-user": BookUserIcon,
  bookmark: BookmarkIcon,
  "bookmark-check": BookmarkCheckIcon,
  "bookmark-plus": BookmarkPlusIcon,
  bookshelf: BookshelfIcon,
  boombox: BoomboxIcon,
  boot: BootIcon,
  "border-all": BorderAllIcon,
  "border-bottom": BorderBottomIcon,
  "border-inner": BorderInnerIcon,
  "border-none": BorderNoneIcon,
  "border-outer": BorderOuterIcon,
  "border-top": BorderTopIcon,
  bot: BotIcon,
  "bot-off": BotOffIcon,
  "bot-sparkle": BotSparkleIcon,
  bottle: BottleIcon,
  "bottom-sheet": BottomSheetIcon,
  "bow-arrow": BowArrowIcon,
  "bow-tie": BowTieIcon,
  bowling: BowlingIcon,
  box: BoxIcon,
  "box-plot": BoxPlotIcon,
  "boxing-glove": BoxingGloveIcon,
  braces: BracesIcon,
  brackets: BracketsIcon,
  brain: BrainIcon,
  bread: BreadIcon,
  breadcrumb: BreadcrumbIcon,
  breakpoint: BreakpointIcon,
  "brick-wall": BrickWallIcon,
  bridge: BridgeIcon,
  briefcase: BriefcaseIcon,
  "briefcase-check": BriefcaseCheckIcon,
  "briefcase-plus": BriefcasePlusIcon,
  "briefcase-search": BriefcaseSearchIcon,
  "bring-forward": BringForwardIcon,
  broccoli: BroccoliIcon,
  broom: BroomIcon,
  brush: BrushIcon,
  "bubble-chart": BubbleChartIcon,
  "bubble-tea": BubbleTeaIcon,
  bucket: BucketIcon,
  bug: BugIcon,
  "bug-off": BugOffIcon,
  "bug-scan": BugScanIcon,
  building: BuildingIcon,
  "bunsen-burner": BunsenBurnerIcon,
  bunting: BuntingIcon,
  burger: BurgerIcon,
  bus: BusIcon,
  butterfly: ButterflyIcon,
  button: ButtonIcon,
  "button-click": ButtonClickIcon,
  cabin: CabinIcon,
  cable: CableIcon,
  "cable-car": CableCarIcon,
  cactus: CactusIcon,
  cake: CakeIcon,
  "cake-slice": CakeSliceIcon,
  calculator: CalculatorIcon,
  calendar: CalendarIcon,
  "calendar-arrow-left": CalendarArrowLeftIcon,
  "calendar-arrow-right": CalendarArrowRightIcon,
  "calendar-bell": CalendarBellIcon,
  "calendar-check": CalendarCheckIcon,
  "calendar-clock": CalendarClockIcon,
  "calendar-day": CalendarDayIcon,
  "calendar-days": CalendarDaysIcon,
  "calendar-dollar": CalendarDollarIcon,
  "calendar-heart": CalendarHeartIcon,
  "calendar-lock": CalendarLockIcon,
  "calendar-minus": CalendarMinusIcon,
  "calendar-off": CalendarOffIcon,
  "calendar-pen": CalendarPenIcon,
  "calendar-plus": CalendarPlusIcon,
  "calendar-range": CalendarRangeIcon,
  "calendar-search": CalendarSearchIcon,
  "calendar-sparkle": CalendarSparkleIcon,
  "calendar-stack": CalendarStackIcon,
  "calendar-star": CalendarStarIcon,
  "calendar-sync": CalendarSyncIcon,
  "calendar-user": CalendarUserIcon,
  "calendar-week": CalendarWeekIcon,
  "calendar-x": CalendarXIcon,
  callout: CalloutIcon,
  camera: CameraIcon,
  "camera-off": CameraOffIcon,
  "camper-van": CamperVanIcon,
  campfire: CampfireIcon,
  candle: CandleIcon,
  "candlestick-chart": CandlestickChartIcon,
  candy: CandyIcon,
  "candy-cane": CandyCaneIcon,
  canoe: CanoeIcon,
  cap: CapIcon,
  capacitor: CapacitorIcon,
  captions: CaptionsIcon,
  car: CarIcon,
  "car-battery": CarBatteryIcon,
  "car-key": CarKeyIcon,
  "car-seat": CarSeatIcon,
  "card-check": CardCheckIcon,
  "card-heart": CardHeartIcon,
  "card-plus": CardPlusIcon,
  "card-reader": CardReaderIcon,
  "card-star": CardStarIcon,
  "card-x": CardXIcon,
  carousel: CarouselIcon,
  carrot: CarrotIcon,
  "cart-check": CartCheckIcon,
  "cart-plus": CartPlusIcon,
  "cart-x": CartXIcon,
  "cash-register": CashRegisterIcon,
  cassette: CassetteIcon,
  cast: CastIcon,
  castle: CastleIcon,
  cat: CatIcon,
  caterpillar: CaterpillarIcon,
  cctv: CctvIcon,
  "ceiling-lamp": CeilingLampIcon,
  cell: CellIcon,
  "cells-merge": CellsMergeIcon,
  "cells-split": CellsSplitIcon,
  "cement-mixer": CementMixerIcon,
  certificate: CertificateIcon,
  champagne: ChampagneIcon,
  "chart-3d": Chart3dIcon,
  "chart-sparkle": ChartSparkleIcon,
  chatbot: ChatbotIcon,
  check: CheckIcon,
  "check-check": CheckCheckIcon,
  cheers: CheersIcon,
  cheese: CheeseIcon,
  "chef-hat": ChefHatIcon,
  cherry: CherryIcon,
  "chess-bishop": ChessBishopIcon,
  "chess-king": ChessKingIcon,
  "chess-knight": ChessKnightIcon,
  "chess-pawn": ChessPawnIcon,
  "chess-queen": ChessQueenIcon,
  "chess-rook": ChessRookIcon,
  "chevron-down": ChevronDownIcon,
  "chevron-left": ChevronLeftIcon,
  "chevron-right": ChevronRightIcon,
  "chevron-up": ChevronUpIcon,
  "chevrons-down": ChevronsDownIcon,
  "chevrons-down-up": ChevronsDownUpIcon,
  "chevrons-left": ChevronsLeftIcon,
  "chevrons-left-right": ChevronsLeftRightIcon,
  "chevrons-right": ChevronsRightIcon,
  "chevrons-up": ChevronsUpIcon,
  "chevrons-up-down": ChevronsUpDownIcon,
  chick: ChickIcon,
  chili: ChiliIcon,
  "chip-ai": ChipAiIcon,
  chisel: ChiselIcon,
  chocolate: ChocolateIcon,
  chopsticks: ChopsticksIcon,
  church: ChurchIcon,
  circle: CircleIcon,
  "circle-alert": CircleAlertIcon,
  "circle-arrow-down": CircleArrowDownIcon,
  "circle-arrow-left": CircleArrowLeftIcon,
  "circle-arrow-right": CircleArrowRightIcon,
  "circle-arrow-up": CircleArrowUpIcon,
  "circle-arrow-up-right": CircleArrowUpRightIcon,
  "circle-check": CircleCheckIcon,
  "circle-chevron-down": CircleChevronDownIcon,
  "circle-chevron-left": CircleChevronLeftIcon,
  "circle-chevron-right": CircleChevronRightIcon,
  "circle-chevron-up": CircleChevronUpIcon,
  "circle-dashed": CircleDashedIcon,
  "circle-dollar": CircleDollarIcon,
  "circle-dot": CircleDotIcon,
  "circle-euro": CircleEuroIcon,
  "circle-help": CircleHelpIcon,
  "circle-minus": CircleMinusIcon,
  "circle-pause": CirclePauseIcon,
  "circle-peso": CirclePesoIcon,
  "circle-play": CirclePlayIcon,
  "circle-plus": CirclePlusIcon,
  "circle-pound": CirclePoundIcon,
  "circle-rupee": CircleRupeeIcon,
  "circle-sparkle": CircleSparkleIcon,
  "circle-stop": CircleStopIcon,
  "circle-user": CircleUserIcon,
  "circle-won": CircleWonIcon,
  "circle-x": CircleXIcon,
  "circle-yen": CircleYenIcon,
  citrus: CitrusIcon,
  city: CityIcon,
  clapperboard: ClapperboardIcon,
  "clear-formatting": ClearFormattingIcon,
  clipboard: ClipboardIcon,
  "clipboard-check": ClipboardCheckIcon,
  "clipboard-list": ClipboardListIcon,
  "clipboard-pen": ClipboardPenIcon,
  "clipboard-plus": ClipboardPlusIcon,
  "clipboard-pulse": ClipboardPulseIcon,
  "clipboard-x": ClipboardXIcon,
  cloche: ClocheIcon,
  clock: ClockIcon,
  "clock-alert": ClockAlertIcon,
  "clock-arrow-down": ClockArrowDownIcon,
  "clock-arrow-up": ClockArrowUpIcon,
  "clock-check": ClockCheckIcon,
  "clock-pause": ClockPauseIcon,
  "clock-plus": ClockPlusIcon,
  "clock-tower": ClockTowerIcon,
  "clock-x": ClockXIcon,
  cloud: CloudIcon,
  "cloud-alert": CloudAlertIcon,
  "cloud-check": CloudCheckIcon,
  "cloud-code": CloudCodeIcon,
  "cloud-download": CloudDownloadIcon,
  "cloud-fog": CloudFogIcon,
  "cloud-lightning": CloudLightningIcon,
  "cloud-lock": CloudLockIcon,
  "cloud-moon": CloudMoonIcon,
  "cloud-off": CloudOffIcon,
  "cloud-rain": CloudRainIcon,
  "cloud-snow": CloudSnowIcon,
  "cloud-sun": CloudSunIcon,
  "cloud-sync": CloudSyncIcon,
  "cloud-upload": CloudUploadIcon,
  "cloud-x": CloudXIcon,
  clover: CloverIcon,
  club: ClubIcon,
  cluster: ClusterIcon,
  coat: CoatIcon,
  coconut: CoconutIcon,
  code: CodeIcon,
  "code-sparkle": CodeSparkleIcon,
  coffee: CoffeeIcon,
  "coffee-bean": CoffeeBeanIcon,
  "coffee-to-go": CoffeeToGoIcon,
  coins: CoinsIcon,
  collapsible: CollapsibleIcon,
  "column-delete": ColumnDeleteIcon,
  "column-insert-left": ColumnInsertLeftIcon,
  "column-insert-right": ColumnInsertRightIcon,
  columns: ColumnsIcon,
  comb: CombIcon,
  "combination-lock": CombinationLockIcon,
  "combo-chart": ComboChartIcon,
  comet: CometIcon,
  command: CommandIcon,
  "commit-check": CommitCheckIcon,
  compass: CompassIcon,
  component: ComponentIcon,
  "computer-tower": ComputerTowerIcon,
  confetti: ConfettiIcon,
  contact: ContactIcon,
  container: ContainerIcon,
  "container-ship": ContainerShipIcon,
  containers: ContainersIcon,
  contract: ContractIcon,
  contrast: ContrastIcon,
  conveyor: ConveyorIcon,
  cookie: CookieIcon,
  "cookie-consent": CookieConsentIcon,
  "cooking-pot": CookingPotIcon,
  cool: CoolIcon,
  copy: CopyIcon,
  copyright: CopyrightIcon,
  corn: CornIcon,
  "corner-down-left": CornerDownLeftIcon,
  "corner-down-right": CornerDownRightIcon,
  "corner-radius": CornerRadiusIcon,
  "corner-up-left": CornerUpLeftIcon,
  "corner-up-right": CornerUpRightIcon,
  "cotton-swab": CottonSwabIcon,
  countdown: CountdownIcon,
  cow: CowIcon,
  cpu: CpuIcon,
  crab: CrabIcon,
  crane: CraneIcon,
  "cream-tube": CreamTubeIcon,
  "credit-card": CreditCardIcon,
  croissant: CroissantIcon,
  crop: CropIcon,
  crosshair: CrosshairIcon,
  crown: CrownIcon,
  cry: CryIcon,
  cupcake: CupcakeIcon,
  cursor: CursorIcon,
  "cursor-click": CursorClickIcon,
  curtains: CurtainsIcon,
  cycle: CycleIcon,
  dashboard: DashboardIcon,
  database: DatabaseIcon,
  "database-check": DatabaseCheckIcon,
  "database-down": DatabaseDownIcon,
  "database-minus": DatabaseMinusIcon,
  "database-plus": DatabasePlusIcon,
  "database-search": DatabaseSearchIcon,
  "database-sparkle": DatabaseSparkleIcon,
  "database-up": DatabaseUpIcon,
  "database-x": DatabaseXIcon,
  "database-zap": DatabaseZapIcon,
  deer: DeerIcon,
  desert: DesertIcon,
  desk: DeskIcon,
  "desktop-computer": DesktopComputerIcon,
  dialog: DialogIcon,
  diamond: DiamondIcon,
  dice: DiceIcon,
  "digital-clock": DigitalClockIcon,
  disc: DiscIcon,
  "distribute-horizontal": DistributeHorizontalIcon,
  "distribute-vertical": DistributeVerticalIcon,
  divide: DivideIcon,
  dizzy: DizzyIcon,
  dna: DnaIcon,
  doctor: DoctorIcon,
  dog: DogIcon,
  "dog-house": DogHouseIcon,
  "dollar-sign": DollarSignIcon,
  "dome-camera": DomeCameraIcon,
  domino: DominoIcon,
  donut: DonutIcon,
  "donut-chart": DonutChartIcon,
  door: DoorIcon,
  "door-open": DoorOpenIcon,
  doorbell: DoorbellIcon,
  "dots-grid": DotsGridIcon,
  download: DownloadIcon,
  "drawing-compass": DrawingCompassIcon,
  dress: DressIcon,
  dresser: DresserIcon,
  drill: DrillIcon,
  drone: DroneIcon,
  "drop-cap": DropCapIcon,
  dropdown: DropdownIcon,
  droplet: DropletIcon,
  "droplet-plus": DropletPlusIcon,
  droplets: DropletsIcon,
  drum: DrumIcon,
  drumstick: DrumstickIcon,
  "dual-monitor": DualMonitorIcon,
  duck: DuckIcon,
  dumbbell: DumbbellIcon,
  "dump-truck": DumpTruckIcon,
  dumpling: DumplingIcon,
  ear: EarIcon,
  earbuds: EarbudsIcon,
  "earbuds-case": EarbudsCaseIcon,
  earrings: EarringsIcon,
  earthquake: EarthquakeIcon,
  "easter-egg": EasterEggIcon,
  eclipse: EclipseIcon,
  "edge-network": EdgeNetworkIcon,
  egg: EggIcon,
  eggplant: EggplantIcon,
  elephant: ElephantIcon,
  elevator: ElevatorIcon,
  "emoji-plus": EmojiPlusIcon,
  engine: EngineIcon,
  environment: EnvironmentIcon,
  equal: EqualIcon,
  eraser: EraserIcon,
  "ethernet-port": EthernetPortIcon,
  "ev-charger": EvChargerIcon,
  exam: ExamIcon,
  excavator: ExcavatorIcon,
  expand: ExpandIcon,
  "external-link": ExternalLinkIcon,
  eye: EyeIcon,
  "eye-drops": EyeDropsIcon,
  "eye-off": EyeOffIcon,
  "eye-scan": EyeScanIcon,
  "eye-sparkle": EyeSparkleIcon,
  "face-mask": FaceMaskIcon,
  factory: FactoryIcon,
  family: FamilyIcon,
  fan: FanIcon,
  "fast-forward": FastForwardIcon,
  faucet: FaucetIcon,
  feather: FeatherIcon,
  fence: FenceIcon,
  "ferris-wheel": FerrisWheelIcon,
  file: FileIcon,
  "file-archive": FileArchiveIcon,
  "file-audio": FileAudioIcon,
  "file-chart": FileChartIcon,
  "file-check": FileCheckIcon,
  "file-clock": FileClockIcon,
  "file-code": FileCodeIcon,
  "file-diff": FileDiffIcon,
  "file-dollar": FileDollarIcon,
  "file-down": FileDownIcon,
  "file-heart": FileHeartIcon,
  "file-image": FileImageIcon,
  "file-json": FileJsonIcon,
  "file-key": FileKeyIcon,
  "file-lock": FileLockIcon,
  "file-minus": FileMinusIcon,
  "file-pen": FilePenIcon,
  "file-percent": FilePercentIcon,
  "file-plus": FilePlusIcon,
  "file-pulse": FilePulseIcon,
  "file-question": FileQuestionIcon,
  "file-search": FileSearchIcon,
  "file-shield": FileShieldIcon,
  "file-signature": FileSignatureIcon,
  "file-sparkle": FileSparkleIcon,
  "file-star": FileStarIcon,
  "file-table": FileTableIcon,
  "file-terminal": FileTerminalIcon,
  "file-text": FileTextIcon,
  "file-up": FileUpIcon,
  "file-user": FileUserIcon,
  "file-video": FileVideoIcon,
  "file-warning": FileWarningIcon,
  "file-x": FileXIcon,
  files: FilesIcon,
  film: FilmIcon,
  filter: FilterIcon,
  "find-replace": FindReplaceIcon,
  "fine-tune": FineTuneIcon,
  fingerprint: FingerprintIcon,
  "fingerprint-check": FingerprintCheckIcon,
  "fingerprint-scan": FingerprintScanIcon,
  "finish-flag": FinishFlagIcon,
  "fire-extinguisher": FireExtinguisherIcon,
  firecracker: FirecrackerIcon,
  fireplace: FireplaceIcon,
  fireworks: FireworksIcon,
  "first-aid-kit": FirstAidKitIcon,
  "first-place": FirstPlaceIcon,
  fish: FishIcon,
  "fish-bowl": FishBowlIcon,
  "fishing-rod": FishingRodIcon,
  flag: FlagIcon,
  flame: FlameIcon,
  flamingo: FlamingoIcon,
  "flash-cards": FlashCardsIcon,
  flashlight: FlashlightIcon,
  flask: FlaskIcon,
  "flask-round": FlaskRoundIcon,
  "flip-horizontal": FlipHorizontalIcon,
  "flip-vertical": FlipVerticalIcon,
  flood: FloodIcon,
  "floor-plan": FloorPlanIcon,
  flowchart: FlowchartIcon,
  flower: FlowerIcon,
  "fold-vertical": FoldVerticalIcon,
  folder: FolderIcon,
  "folder-check": FolderCheckIcon,
  "folder-code": FolderCodeIcon,
  "folder-down": FolderDownIcon,
  "folder-git": FolderGitIcon,
  "folder-heart": FolderHeartIcon,
  "folder-image": FolderImageIcon,
  "folder-key": FolderKeyIcon,
  "folder-lock": FolderLockIcon,
  "folder-medical": FolderMedicalIcon,
  "folder-minus": FolderMinusIcon,
  "folder-open": FolderOpenIcon,
  "folder-plus": FolderPlusIcon,
  "folder-search": FolderSearchIcon,
  "folder-sparkle": FolderSparkleIcon,
  "folder-star": FolderStarIcon,
  "folder-sync": FolderSyncIcon,
  "folder-up": FolderUpIcon,
  "folder-user": FolderUserIcon,
  "folder-x": FolderXIcon,
  folders: FoldersIcon,
  font: FontIcon,
  foot: FootIcon,
  footnote: FootnoteIcon,
  footprints: FootprintsIcon,
  "for-sale": ForSaleIcon,
  forecast: ForecastIcon,
  fork: ForkIcon,
  forklift: ForkliftIcon,
  forward: ForwardIcon,
  fossil: FossilIcon,
  fountain: FountainIcon,
  "fountain-pen": FountainPenIcon,
  fox: FoxIcon,
  fragile: FragileIcon,
  frame: FrameIcon,
  "fried-egg": FriedEggIcon,
  fries: FriesIcon,
  frog: FrogIcon,
  frown: FrownIcon,
  "frying-pan": FryingPanIcon,
  fuel: FuelIcon,
  "full-moon": FullMoonIcon,
  function: FunctionIcon,
  funnel: FunnelIcon,
  "funnel-plus": FunnelPlusIcon,
  "funnel-x": FunnelXIcon,
  galaxy: GalaxyIcon,
  "game-console": GameConsoleIcon,
  gamepad: GamepadIcon,
  "gantt-chart": GanttChartIcon,
  gap: GapIcon,
  garage: GarageIcon,
  garlic: GarlicIcon,
  gauge: GaugeIcon,
  gavel: GavelIcon,
  gem: GemIcon,
  ghost: GhostIcon,
  gift: GiftIcon,
  "gift-card": GiftCardIcon,
  gingerbread: GingerbreadIcon,
  "git-branch": GitBranchIcon,
  "git-branch-plus": GitBranchPlusIcon,
  "git-commit": GitCommitIcon,
  "git-compare": GitCompareIcon,
  "git-fork": GitForkIcon,
  "git-merge": GitMergeIcon,
  "git-pull-request": GitPullRequestIcon,
  "git-pull-request-closed": GitPullRequestClosedIcon,
  "git-pull-request-draft": GitPullRequestDraftIcon,
  glasses: GlassesIcon,
  globe: GlobeIcon,
  glove: GloveIcon,
  "glucose-meter": GlucoseMeterIcon,
  goal: GoalIcon,
  goggles: GogglesIcon,
  "gold-bars": GoldBarsIcon,
  golf: GolfIcon,
  gpu: GpuIcon,
  gradient: GradientIcon,
  "graduation-cap": GraduationCapIcon,
  grape: GrapeIcon,
  "greater-than": GreaterThanIcon,
  grid: GridIcon,
  "grid-plus": GridPlusIcon,
  grill: GrillIcon,
  "grip-vertical": GripVerticalIcon,
  group: GroupIcon,
  guitar: GuitarIcon,
  "hair-dryer": HairDryerIcon,
  hammer: HammerIcon,
  hand: HandIcon,
  "hand-coins": HandCoinsIcon,
  "hand-truck": HandTruckIcon,
  handbag: HandbagIcon,
  handcuffs: HandcuffsIcon,
  handshake: HandshakeIcon,
  hanger: HangerIcon,
  "hard-disk": HardDiskIcon,
  "hard-drive": HardDriveIcon,
  "hard-hat": HardHatIcon,
  harp: HarpIcon,
  hash: HashIcon,
  heading: HeadingIcon,
  "heading-1": Heading1Icon,
  "heading-2": Heading2Icon,
  "heading-3": Heading3Icon,
  "heading-4": Heading4Icon,
  headphones: HeadphonesIcon,
  headset: HeadsetIcon,
  heart: HeartIcon,
  "heart-broken": HeartBrokenIcon,
  "heart-check": HeartCheckIcon,
  "heart-eyes": HeartEyesIcon,
  "heart-minus": HeartMinusIcon,
  "heart-monitor": HeartMonitorIcon,
  "heart-off": HeartOffIcon,
  "heart-plus": HeartPlusIcon,
  "heart-pulse": HeartPulseIcon,
  heartbeat: HeartbeatIcon,
  heatmap: HeatmapIcon,
  helicopter: HelicopterIcon,
  hexagon: HexagonIcon,
  "high-heel": HighHeelIcon,
  highlighter: HighlighterIcon,
  histogram: HistogramIcon,
  history: HistoryIcon,
  hockey: HockeyIcon,
  home: HomeIcon,
  honey: HoneyIcon,
  hoodie: HoodieIcon,
  horseshoe: HorseshoeIcon,
  hospital: HospitalIcon,
  "hospital-bed": HospitalBedIcon,
  "hot-air-balloon": HotAirBalloonIcon,
  "hot-dog": HotDogIcon,
  "hot-spring": HotSpringIcon,
  hotel: HotelIcon,
  hourglass: HourglassIcon,
  "house-bolt": HouseBoltIcon,
  "house-check": HouseCheckIcon,
  "house-clock": HouseClockIcon,
  "house-dollar": HouseDollarIcon,
  "house-droplet": HouseDropletIcon,
  "house-heart": HouseHeartIcon,
  "house-lock": HouseLockIcon,
  "house-percent": HousePercentIcon,
  "house-plus": HousePlusIcon,
  "house-search": HouseSearchIcon,
  "house-user": HouseUserIcon,
  "house-wifi": HouseWifiIcon,
  "house-x": HouseXIcon,
  "ice-cream": IceCreamIcon,
  "ice-skate": IceSkateIcon,
  "id-card": IdCardIcon,
  igloo: IglooIcon,
  image: ImageIcon,
  "image-plus": ImagePlusIcon,
  "image-sparkle": ImageSparkleIcon,
  images: ImagesIcon,
  inbox: InboxIcon,
  incognito: IncognitoIcon,
  indent: IndentIcon,
  infinity: InfinityIcon,
  info: InfoIcon,
  inhaler: InhalerIcon,
  intestine: IntestineIcon,
  iron: IronIcon,
  "iron-tower": IronTowerIcon,
  island: IslandIcon,
  italic: ItalicIcon,
  "iv-drip": IvDripIcon,
  "jack-o-lantern": JackOLanternIcon,
  jam: JamIcon,
  jeepney: JeepneyIcon,
  jellyfish: JellyfishIcon,
  jersey: JerseyIcon,
  joystick: JoystickIcon,
  juice: JuiceIcon,
  "jump-rope": JumpRopeIcon,
  kanban: KanbanIcon,
  kebab: KebabIcon,
  "keep-dry": KeepDryIcon,
  kettle: KettleIcon,
  kettlebell: KettlebellIcon,
  key: KeyIcon,
  "key-card": KeyCardIcon,
  "key-old": KeyOldIcon,
  keyboard: KeyboardIcon,
  keycap: KeycapIcon,
  kidneys: KidneysIcon,
  kite: KiteIcon,
  kiwi: KiwiIcon,
  knife: KnifeIcon,
  koala: KoalaIcon,
  "kpi-card": KpiCardIcon,
  label: LabelIcon,
  ladder: LadderIcon,
  ladybug: LadybugIcon,
  lambda: LambdaIcon,
  lamp: LampIcon,
  "land-plot": LandPlotIcon,
  landmark: LandmarkIcon,
  languages: LanguagesIcon,
  lantern: LanternIcon,
  laptop: LaptopIcon,
  "laptop-check": LaptopCheckIcon,
  "laptop-code": LaptopCodeIcon,
  lasso: LassoIcon,
  laugh: LaughIcon,
  "laundry-basket": LaundryBasketIcon,
  laurel: LaurelIcon,
  "lawn-mower": LawnMowerIcon,
  layers: LayersIcon,
  layout: LayoutIcon,
  "layout-list": LayoutListIcon,
  leaf: LeafIcon,
  "leaning-tower": LeaningTowerIcon,
  led: LedIcon,
  "less-than": LessThanIcon,
  "letter-case": LetterCaseIcon,
  "letter-spacing": LetterSpacingIcon,
  level: LevelIcon,
  library: LibraryIcon,
  lifebuoy: LifebuoyIcon,
  "light-switch": LightSwitchIcon,
  lightbulb: LightbulbIcon,
  "lightbulb-sparkle": LightbulbSparkleIcon,
  lighthouse: LighthouseIcon,
  "line-chart": LineChartIcon,
  "line-height": LineHeightIcon,
  link: LinkIcon,
  "link-off": LinkOffIcon,
  lion: LionIcon,
  lips: LipsIcon,
  lipstick: LipstickIcon,
  list: ListIcon,
  "list-box": ListBoxIcon,
  "list-check": ListCheckIcon,
  "list-checks": ListChecksIcon,
  "list-filter": ListFilterIcon,
  "list-minus": ListMinusIcon,
  "list-music": ListMusicIcon,
  "list-ordered": ListOrderedIcon,
  "list-plus": ListPlusIcon,
  "list-reorder": ListReorderIcon,
  "list-search": ListSearchIcon,
  "list-star": ListStarIcon,
  "list-tree": ListTreeIcon,
  "list-video": ListVideoIcon,
  "list-x": ListXIcon,
  live: LiveIcon,
  liver: LiverIcon,
  "load-balancer": LoadBalancerIcon,
  loader: LoaderIcon,
  locate: LocateIcon,
  "location-medical": LocationMedicalIcon,
  lock: LockIcon,
  "lock-broken": LockBrokenIcon,
  "lock-check": LockCheckIcon,
  "lock-clock": LockClockIcon,
  "lock-open": LockOpenIcon,
  "lock-password": LockPasswordIcon,
  "lock-plus": LockPlusIcon,
  "lock-x": LockXIcon,
  log: LogIcon,
  "log-in": LogInIcon,
  "log-out": LogOutIcon,
  logs: LogsIcon,
  lollipop: LollipopIcon,
  lotion: LotionIcon,
  lotus: LotusIcon,
  lowercase: LowercaseIcon,
  luggage: LuggageIcon,
  "lunch-box": LunchBoxIcon,
  lungs: LungsIcon,
  macaron: MacaronIcon,
  magnet: MagnetIcon,
  "magnetic-field": MagneticFieldIcon,
  mail: MailIcon,
  "mail-alert": MailAlertIcon,
  "mail-check": MailCheckIcon,
  "mail-clock": MailClockIcon,
  "mail-heart": MailHeartIcon,
  "mail-minus": MailMinusIcon,
  "mail-open": MailOpenIcon,
  "mail-plus": MailPlusIcon,
  "mail-search": MailSearchIcon,
  "mail-sparkle": MailSparkleIcon,
  "mail-x": MailXIcon,
  mailbox: MailboxIcon,
  map: MapIcon,
  "map-pin": MapPinIcon,
  "map-pin-check": MapPinCheckIcon,
  "map-pin-plus": MapPinPlusIcon,
  "map-pin-x": MapPinXIcon,
  maracas: MaracasIcon,
  margin: MarginIcon,
  martini: MartiniIcon,
  masonry: MasonryIcon,
  massage: MassageIcon,
  matrix: MatrixIcon,
  maximize: MaximizeIcon,
  medal: MedalIcon,
  "medical-cross": MedicalCrossIcon,
  meditation: MeditationIcon,
  "meeting-table": MeetingTableIcon,
  megaphone: MegaphoneIcon,
  "megaphone-off": MegaphoneOffIcon,
  meh: MehIcon,
  menorah: MenorahIcon,
  menu: MenuIcon,
  merge: MergeIcon,
  message: MessageIcon,
  "message-check": MessageCheckIcon,
  "message-code": MessageCodeIcon,
  "message-dots": MessageDotsIcon,
  "message-heart": MessageHeartIcon,
  "message-lock": MessageLockIcon,
  "message-medical": MessageMedicalIcon,
  "message-minus": MessageMinusIcon,
  "message-off": MessageOffIcon,
  "message-plus": MessagePlusIcon,
  "message-question": MessageQuestionIcon,
  "message-quote": MessageQuoteIcon,
  "message-sparkle": MessageSparkleIcon,
  "message-star": MessageStarIcon,
  "message-text": MessageTextIcon,
  "message-user": MessageUserIcon,
  "message-x": MessageXIcon,
  messages: MessagesIcon,
  metronome: MetronomeIcon,
  mic: MicIcon,
  "mic-off": MicOffIcon,
  microscope: MicroscopeIcon,
  microwave: MicrowaveIcon,
  milestone: MilestoneIcon,
  milk: MilkIcon,
  "mind-map": MindMapIcon,
  minimize: MinimizeIcon,
  minus: MinusIcon,
  mirror: MirrorIcon,
  mixer: MixerIcon,
  molecule: MoleculeIcon,
  "money-bag": MoneyBagIcon,
  "money-transfer": MoneyTransferIcon,
  monitor: MonitorIcon,
  "monitor-check": MonitorCheckIcon,
  "monitor-code": MonitorCodeIcon,
  "monitor-down": MonitorDownIcon,
  "monitor-lock": MonitorLockIcon,
  "monitor-play": MonitorPlayIcon,
  "monitor-smartphone": MonitorSmartphoneIcon,
  "monitor-x": MonitorXIcon,
  monkey: MonkeyIcon,
  moon: MoonIcon,
  "moon-star": MoonStarIcon,
  mop: MopIcon,
  moped: MopedIcon,
  more: MoreIcon,
  mosque: MosqueIcon,
  motherboard: MotherboardIcon,
  "motion-sensor": MotionSensorIcon,
  motorcycle: MotorcycleIcon,
  mountain: MountainIcon,
  mouse: MouseIcon,
  "mouse-animal": MouseAnimalIcon,
  "mouse-left": MouseLeftIcon,
  "mouse-right": MouseRightIcon,
  "mouse-scroll": MouseScrollIcon,
  moustache: MoustacheIcon,
  move: MoveIcon,
  "move-diagonal": MoveDiagonalIcon,
  "move-horizontal": MoveHorizontalIcon,
  "move-vertical": MoveVerticalIcon,
  mushroom: MushroomIcon,
  music: MusicIcon,
  nail: NailIcon,
  "nail-polish": NailPolishIcon,
  "name-badge": NameBadgeIcon,
  navigation: NavigationIcon,
  necklace: NecklaceIcon,
  network: NetworkIcon,
  "neural-network": NeuralNetworkIcon,
  newspaper: NewspaperIcon,
  noodles: NoodlesIcon,
  "not-equal": NotEqualIcon,
  note: NoteIcon,
  notebook: NotebookIcon,
  "number-field": NumberFieldIcon,
  nut: NutIcon,
  obelisk: ObeliskIcon,
  observatory: ObservatoryIcon,
  octagon: OctagonIcon,
  "octagon-alert": OctagonAlertIcon,
  "octagon-x": OctagonXIcon,
  octopus: OctopusIcon,
  "office-chair": OfficeChairIcon,
  "oil-can": OilCanIcon,
  omega: OmegaIcon,
  onion: OnionIcon,
  "org-chart": OrgChartIcon,
  ornament: OrnamentIcon,
  otp: OtpIcon,
  outdent: OutdentIcon,
  oven: OvenIcon,
  owl: OwlIcon,
  pacifier: PacifierIcon,
  package: PackageIcon,
  "package-check": PackageCheckIcon,
  "package-clock": PackageClockIcon,
  "package-down": PackageDownIcon,
  "package-heart": PackageHeartIcon,
  "package-minus": PackageMinusIcon,
  "package-open": PackageOpenIcon,
  "package-plus": PackagePlusIcon,
  "package-search": PackageSearchIcon,
  "package-up": PackageUpIcon,
  "package-x": PackageXIcon,
  padding: PaddingIcon,
  "page-break": PageBreakIcon,
  pager: PagerIcon,
  pagination: PaginationIcon,
  pagoda: PagodaIcon,
  "paint-bucket": PaintBucketIcon,
  "paint-roller": PaintRollerIcon,
  palette: PaletteIcon,
  pallet: PalletIcon,
  "palm-tree": PalmTreeIcon,
  pancakes: PancakesIcon,
  panda: PandaIcon,
  "panel-bottom": PanelBottomIcon,
  "panel-left": PanelLeftIcon,
  "panel-left-close": PanelLeftCloseIcon,
  "panel-left-open": PanelLeftOpenIcon,
  "panel-right": PanelRightIcon,
  "panel-right-close": PanelRightCloseIcon,
  "panel-right-open": PanelRightOpenIcon,
  "panel-top": PanelTopIcon,
  "paper-lantern": PaperLanternIcon,
  paperclip: PaperclipIcon,
  parachute: ParachuteIcon,
  "parcel-locker": ParcelLockerIcon,
  parking: ParkingIcon,
  "party-hat": PartyHatIcon,
  "party-popper": PartyPopperIcon,
  passkey: PasskeyIcon,
  passport: PassportIcon,
  password: PasswordIcon,
  pause: PauseIcon,
  paw: PawIcon,
  peach: PeachIcon,
  peanut: PeanutIcon,
  pear: PearIcon,
  peas: PeasIcon,
  "pen-tool": PenToolIcon,
  pencil: PencilIcon,
  "pencil-sparkle": PencilSparkleIcon,
  penguin: PenguinIcon,
  pentagon: PentagonIcon,
  percent: PercentIcon,
  perfume: PerfumeIcon,
  "pet-bowl": PetBowlIcon,
  "petri-dish": PetriDishIcon,
  phishing: PhishingIcon,
  phone: PhoneIcon,
  "phone-check": PhoneCheckIcon,
  "phone-forward": PhoneForwardIcon,
  "phone-incoming": PhoneIncomingIcon,
  "phone-off": PhoneOffIcon,
  "phone-outgoing": PhoneOutgoingIcon,
  "phone-plus": PhonePlusIcon,
  "phone-x": PhoneXIcon,
  pi: PiIcon,
  piano: PianoIcon,
  pickaxe: PickaxeIcon,
  pickup: PickupIcon,
  "picture-in-picture": PictureInPictureIcon,
  pie: PieIcon,
  "pie-chart": PieChartIcon,
  pig: PigIcon,
  "piggy-bank": PiggyBankIcon,
  pilcrow: PilcrowIcon,
  pill: PillIcon,
  "pill-bottle": PillBottleIcon,
  pillow: PillowIcon,
  pills: PillsIcon,
  pin: PinIcon,
  pineapple: PineappleIcon,
  "ping-pong": PingPongIcon,
  pipe: PipeIcon,
  pipeline: PipelineIcon,
  pipette: PipetteIcon,
  pizza: PizzaIcon,
  "place-setting": PlaceSettingIcon,
  plane: PlaneIcon,
  "plane-landing": PlaneLandingIcon,
  "plane-takeoff": PlaneTakeoffIcon,
  planet: PlanetIcon,
  plant: PlantIcon,
  play: PlayIcon,
  "playing-cards": PlayingCardsIcon,
  plug: PlugIcon,
  "plug-sparkle": PlugSparkleIcon,
  plus: PlusIcon,
  podcast: PodcastIcon,
  podium: PodiumIcon,
  "police-badge": PoliceBadgeIcon,
  popcorn: PopcornIcon,
  popsicle: PopsicleIcon,
  "postage-stamp": PostageStampIcon,
  potato: PotatoIcon,
  potion: PotionIcon,
  power: PowerIcon,
  "power-bank": PowerBankIcon,
  "power-strip": PowerStripIcon,
  prescription: PrescriptionIcon,
  presentation: PresentationIcon,
  pretzel: PretzelIcon,
  printer: PrinterIcon,
  "printer-3d": Printer3dIcon,
  prism: PrismIcon,
  prison: PrisonIcon,
  "progress-25": Progress25Icon,
  "progress-50": Progress50Icon,
  "progress-75": Progress75Icon,
  "progress-bar": ProgressBarIcon,
  "progress-check": ProgressCheckIcon,
  "progress-x": ProgressXIcon,
  projector: ProjectorIcon,
  prompt: PromptIcon,
  protractor: ProtractorIcon,
  "punch-clock": PunchClockIcon,
  "punching-bag": PunchingBagIcon,
  puzzle: PuzzleIcon,
  pylon: PylonIcon,
  "pyramid-chart": PyramidChartIcon,
  pyramids: PyramidsIcon,
  "qr-code": QrCodeIcon,
  queue: QueueIcon,
  quiz: QuizIcon,
  quote: QuoteIcon,
  rabbit: RabbitIcon,
  "racing-helmet": RacingHelmetIcon,
  "radar-chart": RadarChartIcon,
  "radial-chart": RadialChartIcon,
  radiation: RadiationIcon,
  radiator: RadiatorIcon,
  radio: RadioIcon,
  "radio-button": RadioButtonIcon,
  "radio-tower": RadioTowerIcon,
  rainbow: RainbowIcon,
  ram: RamIcon,
  "ramadan-lantern": RamadanLanternIcon,
  rating: RatingIcon,
  razor: RazorIcon,
  receipt: ReceiptIcon,
  "receipt-check": ReceiptCheckIcon,
  "receipt-dollar": ReceiptDollarIcon,
  "receipt-percent": ReceiptPercentIcon,
  "receipt-x": ReceiptXIcon,
  recycle: RecycleIcon,
  redo: RedoIcon,
  "refresh-cw": RefreshCwIcon,
  refrigerator: RefrigeratorIcon,
  regex: RegexIcon,
  registered: RegisteredIcon,
  "remote-control": RemoteControlIcon,
  repeat: RepeatIcon,
  "repeat-one": RepeatOneIcon,
  reply: ReplyIcon,
  "reply-all": ReplyAllIcon,
  resistor: ResistorIcon,
  "restaurant-table": RestaurantTableIcon,
  rewind: RewindIcon,
  "rice-bowl": RiceBowlIcon,
  ring: RingIcon,
  road: RoadIcon,
  "robot-arm": RobotArmIcon,
  rocket: RocketIcon,
  "roller-skate": RollerSkateIcon,
  "rolling-pin": RollingPinIcon,
  "rotate-ccw": RotateCcwIcon,
  "rotate-cw": RotateCwIcon,
  route: RouteIcon,
  router: RouterIcon,
  "row-delete": RowDeleteIcon,
  "row-insert-bottom": RowInsertBottomIcon,
  "row-insert-top": RowInsertTopIcon,
  rows: RowsIcon,
  rss: RssIcon,
  "rubber-duck": RubberDuckIcon,
  "rugby-ball": RugbyBallIcon,
  ruler: RulerIcon,
  runner: RunnerIcon,
  "safety-vest": SafetyVestIcon,
  sailboat: SailboatIcon,
  salad: SaladIcon,
  salt: SaltIcon,
  sandwich: SandwichIcon,
  "santa-hat": SantaHatIcon,
  satellite: SatelliteIcon,
  "satellite-dish": SatelliteDishIcon,
  "sauce-bottle": SauceBottleIcon,
  saucepan: SaucepanIcon,
  sausage: SausageIcon,
  save: SaveIcon,
  saw: SawIcon,
  scale: ScaleIcon,
  scan: ScanIcon,
  "scan-face": ScanFaceIcon,
  scanner: ScannerIcon,
  "scatter-chart": ScatterChartIcon,
  schedule: ScheduleIcon,
  school: SchoolIcon,
  "school-locker": SchoolLockerIcon,
  scissors: ScissorsIcon,
  scooter: ScooterIcon,
  scoreboard: ScoreboardIcon,
  "screen-mirror": ScreenMirrorIcon,
  "screen-share": ScreenShareIcon,
  screw: ScrewIcon,
  screwdriver: ScrewdriverIcon,
  scroll: ScrollIcon,
  "sd-card": SdCardIcon,
  search: SearchIcon,
  "search-check": SearchCheckIcon,
  "search-sparkle": SearchSparkleIcon,
  "search-x": SearchXIcon,
  send: SendIcon,
  separator: SeparatorIcon,
  server: ServerIcon,
  "server-check": ServerCheckIcon,
  "server-plus": ServerPlusIcon,
  "server-rack": ServerRackIcon,
  "server-up": ServerUpIcon,
  "server-x": ServerXIcon,
  "service-bell": ServiceBellIcon,
  "set-square": SetSquareIcon,
  settings: SettingsIcon,
  "sewing-machine": SewingMachineIcon,
  shapes: ShapesIcon,
  share: ShareIcon,
  shark: SharkIcon,
  sheep: SheepIcon,
  shell: ShellIcon,
  shield: ShieldIcon,
  "shield-alert": ShieldAlertIcon,
  "shield-ban": ShieldBanIcon,
  "shield-code": ShieldCodeIcon,
  "shield-half": ShieldHalfIcon,
  "shield-heart": ShieldHeartIcon,
  "shield-key": ShieldKeyIcon,
  "shield-lock": ShieldLockIcon,
  "shield-minus": ShieldMinusIcon,
  "shield-off": ShieldOffIcon,
  "shield-plus": ShieldPlusIcon,
  "shield-question": ShieldQuestionIcon,
  "shield-star": ShieldStarIcon,
  "shield-user": ShieldUserIcon,
  "shield-x": ShieldXIcon,
  "shield-zap": ShieldZapIcon,
  ship: ShipIcon,
  shirt: ShirtIcon,
  "shooting-star": ShootingStarIcon,
  "shopping-bag": ShoppingBagIcon,
  "shopping-cart": ShoppingCartIcon,
  shortcut: ShortcutIcon,
  shorts: ShortsIcon,
  shovel: ShovelIcon,
  shower: ShowerIcon,
  "shrine-gate": ShrineGateIcon,
  shrink: ShrinkIcon,
  shuffle: ShuffleIcon,
  sigma: SigmaIcon,
  signal: SignalIcon,
  "signal-low": SignalLowIcon,
  "signal-medium": SignalMediumIcon,
  "signal-off": SignalOffIcon,
  signature: SignatureIcon,
  signpost: SignpostIcon,
  "sim-card": SimCardIcon,
  "sine-wave": SineWaveIcon,
  siren: SirenIcon,
  skateboard: SkateboardIcon,
  skeleton: SkeletonIcon,
  "skip-back": SkipBackIcon,
  "skip-forward": SkipForwardIcon,
  skirt: SkirtIcon,
  skull: SkullIcon,
  skyscraper: SkyscraperIcon,
  sleep: SleepIcon,
  "sleeping-bag": SleepingBagIcon,
  sleepy: SleepyIcon,
  slider: SliderIcon,
  sliders: SlidersIcon,
  "slot-machine": SlotMachineIcon,
  "smart-watch": SmartWatchIcon,
  smartphone: SmartphoneIcon,
  "smartphone-charging": SmartphoneChargingIcon,
  "smartphone-check": SmartphoneCheckIcon,
  "smartphone-down": SmartphoneDownIcon,
  "smartphone-lock": SmartphoneLockIcon,
  "smartphone-nfc": SmartphoneNfcIcon,
  "smartphone-plus": SmartphonePlusIcon,
  "smartphone-vibrate": SmartphoneVibrateIcon,
  "smartphone-x": SmartphoneXIcon,
  smile: SmileIcon,
  "smoke-detector": SmokeDetectorIcon,
  snail: SnailIcon,
  sneaker: SneakerIcon,
  snorkel: SnorkelIcon,
  snowboard: SnowboardIcon,
  snowflake: SnowflakeIcon,
  snowman: SnowmanIcon,
  soap: SoapIcon,
  "soccer-ball": SoccerBallIcon,
  sock: SockIcon,
  socket: SocketIcon,
  soda: SodaIcon,
  sofa: SofaIcon,
  "solar-panel": SolarPanelIcon,
  "solar-system": SolarSystemIcon,
  "sort-alphabetical": SortAlphabeticalIcon,
  "sort-ascending": SortAscendingIcon,
  "sort-descending": SortDescendingIcon,
  "sort-numeric": SortNumericIcon,
  soup: SoupIcon,
  "space-station": SpaceStationIcon,
  spade: SpadeIcon,
  sparkle: SparkleIcon,
  sparkles: SparklesIcon,
  spatula: SpatulaIcon,
  speaker: SpeakerIcon,
  speedboat: SpeedboatIcon,
  "spell-check": SpellCheckIcon,
  spider: SpiderIcon,
  spinner: SpinnerIcon,
  "spinning-top": SpinningTopIcon,
  "spline-chart": SplineChartIcon,
  split: SplitIcon,
  "split-view": SplitViewIcon,
  sponge: SpongeIcon,
  spoon: SpoonIcon,
  "spray-bottle": SprayBottleIcon,
  sprout: SproutIcon,
  square: SquareIcon,
  "square-check": SquareCheckIcon,
  "square-code": SquareCodeIcon,
  "square-minus": SquareMinusIcon,
  "square-pen": SquarePenIcon,
  "square-plus": SquarePlusIcon,
  "square-sparkle": SquareSparkleIcon,
  "square-wave": SquareWaveIcon,
  "square-x": SquareXIcon,
  stairs: StairsIcon,
  stamp: StampIcon,
  stapler: StaplerIcon,
  star: StarIcon,
  "star-half": StarHalfIcon,
  "star-off": StarOffIcon,
  starfish: StarfishIcon,
  "status-away": StatusAwayIcon,
  "status-busy": StatusBusyIcon,
  "status-offline": StatusOfflineIcon,
  "status-online": StatusOnlineIcon,
  steak: SteakIcon,
  "steering-wheel": SteeringWheelIcon,
  "step-chart": StepChartIcon,
  "step-into": StepIntoIcon,
  "step-out": StepOutIcon,
  "step-over": StepOverIcon,
  stethoscope: StethoscopeIcon,
  "stilt-house": StiltHouseIcon,
  stocking: StockingIcon,
  stomach: StomachIcon,
  stool: StoolIcon,
  stopwatch: StopwatchIcon,
  store: StoreIcon,
  strawberry: StrawberryIcon,
  stretcher: StretcherIcon,
  strikethrough: StrikethroughIcon,
  stroller: StrollerIcon,
  student: StudentIcon,
  submarine: SubmarineIcon,
  subscript: SubscriptIcon,
  sun: SunIcon,
  "sun-hat": SunHatIcon,
  sunflower: SunflowerIcon,
  sunglasses: SunglassesIcon,
  sunrise: SunriseIcon,
  sunset: SunsetIcon,
  superscript: SuperscriptIcon,
  "support-agent": SupportAgentIcon,
  surfboard: SurfboardIcon,
  surprised: SurprisedIcon,
  sushi: SushiIcon,
  "swatch-book": SwatchBookIcon,
  swimmer: SwimmerIcon,
  swimming: SwimmingIcon,
  "swimming-pool": SwimmingPoolIcon,
  sword: SwordIcon,
  synthesizer: SynthesizerIcon,
  syringe: SyringeIcon,
  table: TableIcon,
  "table-header": TableHeaderIcon,
  "table-of-contents": TableOfContentsIcon,
  tablet: TabletIcon,
  "tablet-smartphone": TabletSmartphoneIcon,
  tabs: TabsIcon,
  taco: TacoIcon,
  tag: TagIcon,
  tags: TagsIcon,
  tambourine: TambourineIcon,
  "tape-measure": TapeMeasureIcon,
  target: TargetIcon,
  taxi: TaxiIcon,
  tea: TeaIcon,
  teacher: TeacherIcon,
  teapot: TeapotIcon,
  "teddy-bear": TeddyBearIcon,
  telescope: TelescopeIcon,
  tennis: TennisIcon,
  tent: TentIcon,
  terminal: TerminalIcon,
  "terminal-sparkle": TerminalSparkleIcon,
  "test-kit": TestKitIcon,
  "test-tube": TestTubeIcon,
  "text-color": TextColorIcon,
  "text-columns": TextColumnsIcon,
  "text-cursor": TextCursorIcon,
  "text-field": TextFieldIcon,
  "text-left-to-right": TextLeftToRightIcon,
  "text-right-to-left": TextRightToLeftIcon,
  "text-search": TextSearchIcon,
  "text-size": TextSizeIcon,
  "text-sparkle": TextSparkleIcon,
  "text-wrap": TextWrapIcon,
  theater: TheaterIcon,
  thermometer: ThermometerIcon,
  thermostat: ThermostatIcon,
  "this-side-up": ThisSideUpIcon,
  "thought-bubble": ThoughtBubbleIcon,
  thread: ThreadIcon,
  "thumbs-down": ThumbsDownIcon,
  "thumbs-up": ThumbsUpIcon,
  ticket: TicketIcon,
  "ticket-check": TicketCheckIcon,
  "ticket-percent": TicketPercentIcon,
  "ticket-plus": TicketPlusIcon,
  "ticket-x": TicketXIcon,
  tie: TieIcon,
  tiger: TigerIcon,
  "time-back": TimeBackIcon,
  "time-forward": TimeForwardIcon,
  "time-zone": TimeZoneIcon,
  timeline: TimelineIcon,
  timer: TimerIcon,
  "timer-off": TimerOffIcon,
  "tip-jar": TipJarIcon,
  tire: TireIcon,
  toast: ToastIcon,
  "toggle-off": ToggleOffIcon,
  "toggle-on": ToggleOnIcon,
  toilet: ToiletIcon,
  token: TokenIcon,
  tomato: TomatoIcon,
  "tongue-out": TongueOutIcon,
  toolbox: ToolboxIcon,
  tooltip: TooltipIcon,
  tooth: ToothIcon,
  toothbrush: ToothbrushIcon,
  "top-hat": TopHatIcon,
  tornado: TornadoIcon,
  "toy-brick": ToyBrickIcon,
  trackpad: TrackpadIcon,
  tractor: TractorIcon,
  trademark: TrademarkIcon,
  "traffic-cone": TrafficConeIcon,
  "traffic-light": TrafficLightIcon,
  train: TrainIcon,
  tram: TramIcon,
  trash: TrashIcon,
  "trash-can": TrashCanIcon,
  treadmill: TreadmillIcon,
  "treasure-chest": TreasureChestIcon,
  "treasure-map": TreasureMapIcon,
  tree: TreeIcon,
  "tree-pine": TreePineIcon,
  treemap: TreemapIcon,
  "trending-down": TrendingDownIcon,
  "trending-up": TrendingUpIcon,
  triangle: TriangleIcon,
  "triangle-alert": TriangleAlertIcon,
  tripod: TripodIcon,
  "triumphal-arch": TriumphalArchIcon,
  trophy: TrophyIcon,
  trousers: TrousersIcon,
  trowel: TrowelIcon,
  truck: TruckIcon,
  "truck-check": TruckCheckIcon,
  "truck-clock": TruckClockIcon,
  "truck-fast": TruckFastIcon,
  "truck-return": TruckReturnIcon,
  "truck-x": TruckXIcon,
  trumpet: TrumpetIcon,
  tulip: TulipIcon,
  "tuning-fork": TuningForkIcon,
  turntable: TurntableIcon,
  turtle: TurtleIcon,
  tv: TvIcon,
  "tv-tower": TvTowerIcon,
  "two-factor": TwoFactorIcon,
  type: TypeIcon,
  "u-turn-left": UTurnLeftIcon,
  "u-turn-right": UTurnRightIcon,
  ufo: UfoIcon,
  umbrella: UmbrellaIcon,
  underline: UnderlineIcon,
  undo: UndoIcon,
  "unfold-vertical": UnfoldVerticalIcon,
  upload: UploadIcon,
  uppercase: UppercaseIcon,
  usb: UsbIcon,
  "usb-c": UsbCIcon,
  user: UserIcon,
  "user-check": UserCheckIcon,
  "user-clock": UserClockIcon,
  "user-down": UserDownIcon,
  "user-heart": UserHeartIcon,
  "user-lock": UserLockIcon,
  "user-minus": UserMinusIcon,
  "user-pen": UserPenIcon,
  "user-plus": UserPlusIcon,
  "user-question": UserQuestionIcon,
  "user-search": UserSearchIcon,
  "user-sparkle": UserSparkleIcon,
  "user-star": UserStarIcon,
  "user-switch": UserSwitchIcon,
  "user-tie": UserTieIcon,
  "user-up": UserUpIcon,
  "user-voice": UserVoiceIcon,
  "user-x": UserXIcon,
  users: UsersIcon,
  utensils: UtensilsIcon,
  vaccine: VaccineIcon,
  vacuum: VacuumIcon,
  van: VanIcon,
  variable: VariableIcon,
  vault: VaultIcon,
  "venn-diagram": VennDiagramIcon,
  video: VideoIcon,
  "video-off": VideoOffIcon,
  "video-port": VideoPortIcon,
  "video-sparkle": VideoSparkleIcon,
  vinyl: VinylIcon,
  violin: ViolinIcon,
  virus: VirusIcon,
  voicemail: VoicemailIcon,
  volcano: VolcanoIcon,
  volleyball: VolleyballIcon,
  volume: VolumeIcon,
  "volume-off": VolumeOffIcon,
  vpn: VpnIcon,
  "vr-headset": VrHeadsetIcon,
  waffle: WaffleIcon,
  "walkie-talkie": WalkieTalkieIcon,
  walking: WalkingIcon,
  wallet: WalletIcon,
  wand: WandIcon,
  wardrobe: WardrobeIcon,
  warehouse: WarehouseIcon,
  "washing-machine": WashingMachineIcon,
  watch: WatchIcon,
  "water-glass": WaterGlassIcon,
  "waterfall-chart": WaterfallChartIcon,
  "watering-can": WateringCanIcon,
  watermelon: WatermelonIcon,
  wave: WaveIcon,
  waves: WavesIcon,
  webcam: WebcamIcon,
  webhook: WebhookIcon,
  "wedding-rings": WeddingRingsIcon,
  "welding-mask": WeldingMaskIcon,
  whale: WhaleIcon,
  wheat: WheatIcon,
  wheelbarrow: WheelbarrowIcon,
  wheelchair: WheelchairIcon,
  whisk: WhiskIcon,
  whisky: WhiskyIcon,
  whistle: WhistleIcon,
  whiteboard: WhiteboardIcon,
  wifi: WifiIcon,
  "wifi-check": WifiCheckIcon,
  "wifi-low": WifiLowIcon,
  "wifi-off": WifiOffIcon,
  "wifi-x": WifiXIcon,
  wind: WindIcon,
  "wind-turbine": WindTurbineIcon,
  windmill: WindmillIcon,
  window: WindowIcon,
  "window-check": WindowCheckIcon,
  "window-code": WindowCodeIcon,
  "window-plus": WindowPlusIcon,
  "window-search": WindowSearchIcon,
  "window-x": WindowXIcon,
  wine: WineIcon,
  wink: WinkIcon,
  wireframe: WireframeIcon,
  "witch-hat": WitchHatIcon,
  workflow: WorkflowIcon,
  "wrap-left": WrapLeftIcon,
  "wrap-right": WrapRightIcon,
  wreath: WreathIcon,
  wrench: WrenchIcon,
  x: XIcon,
  "x-ray": XRayIcon,
  "yo-yo": YoYoIcon,
  "yoga-mat": YogaMatIcon,
  zap: ZapIcon,
  "zap-off": ZapOffIcon,
  "zoom-in": ZoomInIcon,
  "zoom-out": ZoomOutIcon,
};
