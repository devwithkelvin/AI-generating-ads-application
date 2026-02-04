import { UploadIcon, VideoIcon, ZapIcon } from "lucide-react";

export const featuresData = [
  {
    icon: <UploadIcon className="w-6 h-6" />,
    title: "Smart Upload",
    desc: "Drag and drop your assets. we auto optimize formats and sizes",
  },
  {
    icon: <ZapIcon className="w-6 h-6" />,
    title: "Insant Generation",
    desc: "optimized models deliver output in seconds with great fidelity",
  },
  {
    icon: <VideoIcon className="w-6 h-6" />,
    title: "Video Synthesis",
    desc: "We launch, optimize and continuously improve to drive measurable business growth.",
  },
];

export const plansData = [
  {
    id: "starter",
    name: "Starter",
    price: "$10",
    desc: "Try platform at no cost",
    credits: 25,
    features: [
      "25 credits",
      "standard quality",
      "No Watermark",
      "slower generation speed",
      "Email support",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    price: "$29",
    desc: "Creators & small teams",
    credits: 80,
    features: [
      "80 credits",
      "HD quality",
      "No Watermark",
      "Video Generation",
      "Priority support",
    ],
    popular: true,
  },
  {
    id: "ultra",
    name: "ultra",
    price: "$99",
    desc: "Scale across teams and agencies",
    credits: 300,
    features: [
      "300 credits",
      "FHD quality",
      "No Watermark",
      "Fast generation speed",
      "Chat + Email support",
    ],
  },
];

export const faqData = [
  {
    question: "How does the AI actually create the reel?",
    answer:
      "Magic? Almost. You upload a photo of your model and your product, and our AI stitches them into a high-quality video (UGC-style) with realistic movements and transitions, ready for TikTok or Reels.",
  },
  {
    question: "Do I need professional photos to get a good result?",
    answer:
      "Not at all! As long as the lighting is decent and the subject is clear, our AI can handle the rest. Standard smartphone photos usually work best for that authentic UGC vibe.",
  },
  {
    question: "How long does it take to generate my video?",
    answer:
      "Most reels are ready in under 60 seconds. We'll notify you the moment the rendering is finished so you can preview and download it immediately.",
  },
  {
    question: "Can I use these videos for paid ads?",
    answer:
      "Absolutely. Once you generate and download your reel, you own the rights to use it across Instagram, TikTok, YouTube Shorts, or Facebook Ads.",
  },
  {
    question: "What if the AI output looks a bit... funky?",
    answer:
      "AI can sometimes get a little creative! If the first result isn't perfect, you can tweak your inputs and regenerate. We’re constantly updating our models to ensure the most realistic physics and lighting.",
  },
];

export const footerLinks = [
  {
    title: "Quick Links",
    links: [
      { name: "Home", url: "#" },
      { name: "Features", url: "#" },
      { name: "Pricing", url: "#" },
      { name: "FAQ", url: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { name: "Privacy Policy", url: "#" },
      { name: "Terms of Service", url: "#" },
    ],
  },
  {
    title: "Connect",
    links: [
      { name: "Twitter", url: "#" },
      { name: "LinkedIn", url: "#" },
      { name: "GitHub", url: "#" },
    ],
  },
];
