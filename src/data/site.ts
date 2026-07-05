import { CalendarDays, Gift, Heart, Instagram, Mail, Palette, Scissors, ShoppingBag, Sparkles, Star } from "lucide-react";
import { images, imageList } from "../assets/images";

export const navItems = [
  { label: "Home", path: "/" },
  { label: "Collections", path: "/collections" },
  { label: "Patterns", path: "/patterns" },
  { label: "Workshops", path: "/workshops" },
  { label: "About", path: "/about" },
  { label: "Journal", path: "/journal" },
  { label: "Contact", path: "/contact" },
];

export const img = {
  hero: images.berryBearPlush,
  heroAlt: images.heroAlt,
  heroMain: images.heroMain,
  teddy: images.plushies,
  bagColor: images.crochetDaisyBag,
  bagSoft: images.bags,
  cardigan: images.toys,
  plushies: images.plushies,
  babyToy: images.berryBearPlush,
  blanket: images.blankets,
  cactus: images.patternBag,
  flowers: images.sunflowerBouquet,
  pillows: images.accessories,
  grannyPink: images.patternBlanket,
  yarnBlue: images.yarnTable,
  yarnPastel: images.heroMain,
  hands: images.handsCrocheting,
  cozyDesk: images.makerStudio,
  workspace: images.yarnTable,
  softYarn: images.heroAlt,
  craftTable: images.workshopKit,
  bouquet: images.sunflowerBouquet,
  sunflowerBag: images.sunflowerBouquet,
  blueBag: images.patternBag,
  hangingBag: images.tulipBucketBag,
  flowerPot: images.sunflowerBouquet,
  bluePlush: images.plushies,
  whiteBag: images.bags,
  booth: images.gallery04,
  crochetHand: images.handsCrocheting,
  hookSet: images.workshopKit,
  woolWall: images.heroAlt,
};

export const heroSlides = [
  img.teddy,
  img.bagColor,
  img.sunflowerBag,
  img.cardigan,
  img.blanket,
];

export const collections = [
  { title: "Plushie Friends", path: "/collections", tag: "Cute", image: img.teddy, color: "from-violet-500 to-pink-300", caption: "tiny crochet buddies for gifting and desk corners" },
  { title: "Flower Bags", path: "/collections", tag: "Viral", image: img.bagColor, color: "from-pink-500 to-orange-300", caption: "soft straps, flower power and main-character energy" },
  { title: "Granny Square Core", path: "/patterns", tag: "DIY", image: img.grannyPink, color: "from-rose-400 to-fuchsia-400", caption: "retro squares, happy patterns and blanket inspo" },
  { title: "Cozy Blanket Club", path: "/collections", tag: "Soft", image: img.blanket, color: "from-sky-400 to-violet-400", caption: "snuggle-ready pieces that photograph beautifully" },
  { title: "Yarn Kits", path: "/patterns", tag: "Starter", image: img.yarnPastel, color: "from-emerald-300 to-yellow-300", caption: "everything you need to start your handmade era" },
  { title: "Wearable Drops", path: "/collections", tag: "Drop", image: img.cardigan, color: "from-orange-400 to-pink-300", caption: "tops, cardigans and styling-ready crochet pieces" },
  { title: "Sunflower Market", path: "/collections", tag: "Fresh", image: img.bouquet, color: "from-yellow-300 to-green-300", caption: "crochet flowers that never wilt" },
  { title: "Room Decor", path: "/collections", tag: "Home", image: img.pillows, color: "from-lime-300 to-teal-300", caption: "cute handmade corners for shelves and beds" },
];

export const products = [
  { name: "Baby Deer Rattle", price: "₹899", image: img.teddy, badge: "New", icon: Heart },
  { name: "Premium Yarn", price: "₹1,499", image: img.bagColor, badge: "Viral", icon: ShoppingBag },
  { name: "Woven Crossbody", price: "₹1,099", image: img.sunflowerBag, badge: "Gift ready", icon: Gift },
  { name: "Little Bear", price: "₹1,299", image: img.cardigan, badge: "Drop", icon: Sparkles },
  { name: "Sunflower Pot", price: "₹1,599", image: img.hangingBag, badge: "Cute", icon: ShoppingBag },
  { name: "Round Crochet Bag", price: "₹1,299", image: img.pillows, badge: "Home", icon: Heart },
  { name: "Bunny Bloom Set", price: "₹799", image: img.blanket, badge: "Cozy", icon: Gift },
  { name: "Chenille Blanket", price: "₹2799", image: img.yarnPastel, badge: "DIY", icon: Scissors },
];

export const patternCards = [
  { title: "Mini Plushie Pattern", level: "Beginner", time: "2 hrs", price: "₹199", image: img.teddy },
  { title: "Crochet Flower Bag", level: "Easy", time: "4 hrs", price: "₹249", image: img.bagColor },
  { title: "Granny Square Blanket", level: "Medium", time: "6 hrs", price: "₹299", image: img.grannyPink },
  { title: "Pastel Top Guide", level: "Advanced", time: "12 hrs", price: "₹399", image: img.cardigan },
  { title: "Cute Decor Pattern", level: "Easy", time: "3 hrs", price: "₹179", image: img.pillows },
  { title: "Chunky Blanket Guide", level: "Medium", time: "9 hrs", price: "₹349", image: img.blanket },
];

export const workshops = [
  { title: "Crochet From Zero", date: "Sunday Batch", seats: "12 seats", image: img.hands, icon: CalendarDays, tone: "bg-pink-200" },
  { title: "Make A Plushie Day", date: "Weekend Pop-up", seats: "8 seats", image: img.teddy, icon: Sparkles, tone: "bg-violet-200" },
  { title: "Color Theory For Yarn", date: "Online", seats: "30 seats", image: img.yarnBlue, icon: Palette, tone: "bg-yellow-200" },
  { title: "Crochet Bag Bootcamp", date: "2-week Sprint", seats: "10 seats", image: img.bagColor, icon: ShoppingBag, tone: "bg-orange-200" },
];

export const journal = [
  { title: "How to style crochet bags for a Pinterest shoot", tag: "Lookbook", image: img.bagColor },
  { title: "5 yarn color combos that make your feed pop", tag: "Moodboard", image: img.yarnPastel },
  { title: "Why handmade gifts feel more personal", tag: "Story", image: img.teddy },
  { title: "Granny square ideas for beginners", tag: "DIY", image: img.grannyPink },
  { title: "Building a crochet booth people photograph", tag: "Branding", image: img.booth },
  { title: "Care tips for bags, cardigans and plushies", tag: "Care", image: img.cardigan },
];

export const stats = [
  { label: "Happy customers", value: "2.5K+", icon: Heart },
  { label: "Orders completed", value: "1.2K+", icon: ShoppingBag },
  { label: "Average rating", value: "4.8★", icon: Star },
  { label: "Unique designs", value: "50+", icon: Sparkles },
];

export const contactCards = [
  { title: "Custom Orders", text: "Send your idea, colors and size. We reply with quote and timeline.", icon: Mail },
  { title: "Wholesale", text: "Cute crochet drops for boutiques, salons, gifting and pop-ups.", icon: ShoppingBag },
  { title: "Workshops", text: "Book private crochet sessions for birthdays, clubs and college events.", icon: CalendarDays },
];

export const galleryImages = imageList;
