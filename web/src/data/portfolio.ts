import type { Project, WorkCategory, WorkImage, WorkItem } from "@/types";
import amoDesktop from "@/assets/works/amo-site-desktop.webp";
import amoMobile from "@/assets/works/amo-site-mobile.webp";
import moloukDesktop from "@/assets/works/molouk-site-desktop.webp";
import moloukMobile from "@/assets/works/molouk-site-mobile.webp";
import moloukLogo from "@/assets/works/molouk-logo.webp";
import amoLogo from "@/assets/works/amo-logo.webp";
import amoMenu1 from "@/assets/works/amo-menu-1.webp";
import amoMenu2 from "@/assets/works/amo-menu-2.webp";
import signPoles from "@/assets/works/sign-poles.webp";
import card from "@/assets/works/card.webp";
import cam from "@/assets/works/poster-cam.webp";
import carpet from "@/assets/works/poster-carpet.webp";
import fire from "@/assets/works/poster-fire.webp";
import homeCam from "@/assets/works/poster-home-cam.webp";
import mandi from "@/assets/works/poster-mandi.webp";
import note from "@/assets/works/poster-note.webp";
import ornament from "@/assets/works/poster-ornament.webp";
import santa from "@/assets/works/poster-santa.webp";
import sea from "@/assets/works/poster-sea.webp";
import signs from "@/assets/works/poster-signs.webp";
import skiFix from "@/assets/works/poster-ski-fix.webp";
import sleigh from "@/assets/works/poster-sleigh.webp";
import street from "@/assets/works/poster-street.webp";
import superHawawshi from "@/assets/works/poster-super.webp";
import tree from "@/assets/works/poster-tree.webp";
import wanted from "@/assets/works/poster-wanted.webp";

/** لإضافة مشروع: ضع الصور في src/assets/works ثم أضف عنصراً هنا. كل شيء آخر يتحدث تلقائياً. */
export const projects: Project[] = [
  {
    slug: "molouk-elbahr-website",
    title: "موقع ملوك البحر",
    client: "ملوك البحر",
    category: "web",
    type: "موقع مطعم",
    summary: "موقع لمطعم أسماك يعرض المنيو كاملاً ويرسل الطلب جاهزاً على واتساب.",
    details: [
      "احتاج المطعم إلى مكان واحد يجمع الأصناف والأسعار، ويسهّل الطلب على من يتصفح من الموبايل.",
      "بُني الموقع حول المنيو: أقسام واضحة، واختيار للأصناف، ثم رسالة واتساب مرتبة تصل إلى المطعم. والألوان من عالم البحر، والشعار في الصدارة.",
    ],
    scope: ["تصميم الواجهة", "منيو إلكتروني", "طلب عبر واتساب", "تجربة موبايل"],
    images: [
      { src: moloukDesktop, title: "الصفحة الرئيسية على الكمبيوتر", alt: "الصفحة الرئيسية لموقع مطعم ملوك البحر على شاشة الكمبيوتر" },
      { src: moloukMobile, title: "الصفحة الرئيسية على الموبايل", alt: "موقع مطعم ملوك البحر على شاشة الموبايل" },
    ],
    url: "https://belalfathi50-blip.github.io/molouk-elbahr/",
  },
  {
    slug: "amo-lotfy-website",
    title: "موقع عمو لطفي",
    client: "عمو لطفي",
    category: "web",
    type: "موقع مطعم",
    summary: "موقع لمطعم أكل شعبي: منيو وعروض وطلب مباشر على واتساب.",
    details: [
      "عمو لطفي مطعم له شخصية واضحة وجمهور يطلب بسرعة، فجاء الموقع بنفس الروح: ألوان ساخنة، ولهجة قريبة، وطلب في خطوات قليلة.",
      "يعرض الموقع الأقسام والعروض، ويجمع الزائر طلبه ثم يرسله مرتباً على واتساب.",
    ],
    scope: ["تصميم الواجهة", "منيو إلكتروني", "عروض", "طلب عبر واتساب"],
    images: [
      { src: amoDesktop, title: "الصفحة الرئيسية على الكمبيوتر", alt: "الصفحة الرئيسية لموقع مطعم عمو لطفي على شاشة الكمبيوتر" },
      { src: amoMobile, title: "الصفحة الرئيسية على الموبايل", alt: "موقع مطعم عمو لطفي على شاشة الموبايل" },
    ],
    url: "https://belalfathi50-blip.github.io/amo-lotfy/",
  },
  {
    slug: "amo-lotfy-social-media",
    title: "بوسترات عمو لطفي",
    client: "عمو لطفي",
    category: "social",
    type: "تصميم سوشيال ميديا",
    summary: "سلسلة بوسترات لمطعم واحد، لكل بوستر فكرة مختلفة وشخصية واحدة ثابتة.",
    details: [
      "بدلاً من تكرار صورة الطبق والسعر، بُنيت السلسلة على مواقف: سندوتش مطلوب للعدالة، وبرجر على بساط الريح، وسندوتشات تتزحلق على الجليد.",
      "يبقى الشعار والعنوان في كل تصميم، فتعرف صاحب البوست قبل أن تقرأ اسمه.",
    ],
    scope: ["أفكار إعلانية", "تصميم بوستات", "كتابة العناوين", "بوسترات عروض"],
    images: [
      { src: carpet, title: "طعم يوديك لبعيد", alt: "بوستر برجر على بساط الريح لمطعم عمو لطفي" },
      { src: wanted, title: "مطلوب للعدالة", alt: "بوستر سندوتش كبدة على هيئة إعلان مطلوب للعدالة لمطعم عمو لطفي" },
      { src: ornament, title: "برجر الكريسماس", alt: "بوستر برجر معلق على شجرة الكريسماس لمطعم عمو لطفي" },
      { src: signs, title: "الطريق دايماً بيعدي", alt: "بوستر لافتات طريق تقود إلى مطعم عمو لطفي" },
      { src: note, title: "كنت داخل أجرب بس", alt: "بوستر سندوتش مع ورقة مكتوبة لمطعم عمو لطفي" },
      { src: street, title: "هو في إيه؟", alt: "بوستر زحام أمام مطعم عمو لطفي ليلاً" },
      { src: skiFix, title: "السندوتشات بتتزحلق", alt: "بوستر سندوتشات تتزحلق على الجليد لعرض التوصيل من عمو لطفي" },
      { src: fire, title: "الجو سقعة", alt: "بوستر سندوتشات حول نار التدفئة لعرض التوصيل من عمو لطفي" },
      { src: superHawawshi, title: "حواوشي سوبر", alt: "بوستر حواوشي سوبر لمطعم عمو لطفي" },
    ],
  },
  {
    slug: "alalameya-pole-signs",
    title: "لافتات أعمدة الإنارة",
    client: "العالمية",
    category: "signs",
    type: "تصميم لافتات خارجية",
    summary: "تصميم لافتة رأسية لأعمدة الإنارة، معروض على صورة شارع حقيقي.",
    details: [
      "لافتة العمود تُرى من سيارة متحركة، لذلك اكتفى التصميم باسم كبير ورقم هاتف واضح وتباين قوي بين الأزرق والأصفر.",
      "الصورة تصوّر بصري للتصميم في مكانه، وهي الخطوة التي نعرضها على العميل قبل الطباعة ليرى الحجم والوضوح.",
    ],
    scope: ["تصميم رأسي", "تصوّر على صورة المكان", "تجهيز للطباعة"],
    images: [{ src: signPoles, title: "تصوّر للافتات على أعمدة الشارع", alt: "تصوّر بصري للافتات العالمية للدعاية والإعلان على أعمدة إنارة في شارع" }],
  },
  {
    slug: "koshary-elghobashy-new-year",
    title: "العام الجديد مع الغباشي",
    client: "كشري الغباشي",
    category: "social",
    type: "تصميم موسمي",
    summary: "تصميمان لموسم رأس السنة بألوان المطعم وطبق الكشري في قلب المشهد.",
    details: [
      "موسم رأس السنة مزدحم بالتهاني المتشابهة، فأصبح طبق الكشري نفسه هو الهدية: مرة في يد سانتا، ومرة على زلاجته.",
      "التصميمان بالعرض ليناسبا غلاف الصفحة والإعلان، مع إبراز رقم الخط الساخن.",
    ],
    scope: ["تصميم موسمي", "غلاف صفحة", "بوست إعلاني"],
    images: [
      { src: santa, title: "السنة الجديدة أحلى", alt: "تصميم سانتا يحمل طبق كشري الغباشي بمناسبة العام الجديد" },
      { src: sleigh, title: "سنة سعيدة عليكم", alt: "تصميم زلاجة تحمل أطباق كشري الغباشي بمناسبة عام 2027" },
    ],
  },
  {
    slug: "amo-lotfy-menu",
    title: "منيو وشعار عمو لطفي",
    client: "عمو لطفي",
    category: "brand",
    type: "هوية ومنيو مطبوع",
    summary: "منيو من وجهين يرتب عشرات الأصناف في أقسام سهلة القراءة.",
    details: [
      "منيو كبير بأصناف كثيرة وأسعار متعددة. التحدي هنا هو الترتيب: عناوين حمراء بارزة، وأعمدة متوازنة، وأسعار على خط واحد.",
      "شخصية عمو لطفي في الشعار أصبحت العنصر الذي يجمع المنيو والموقع والبوسترات.",
    ],
    scope: ["شعار", "تصميم منيو", "تجهيز للطباعة"],
    images: [
      { src: amoMenu1, title: "المنيو: الوجه الأول", alt: "الوجه الأول من منيو مطعم عمو لطفي المطبوع" },
      { src: amoMenu2, title: "المنيو: الوجه الثاني", alt: "الوجه الثاني من منيو مطعم عمو لطفي المطبوع" },
      { src: amoLogo, title: "شعار عمو لطفي", alt: "شعار مطعم عمو لطفي الدائري" },
    ],
  },
  {
    slug: "molouk-elbahr-brand",
    title: "شعار وبوستر ملوك البحر",
    client: "ملوك البحر",
    category: "brand",
    type: "شعار وبوستر",
    summary: "شعار سمكة متوجة، وبوستر يضع المعروض الطازج في الواجهة.",
    details: [
      "الاسم فيه ملوك وبحر، فجمع الشعار الاثنين في رسم واحد يُفهم من أول نظرة ويصلح للموقع والتغليف.",
      "أما البوستر فترك الصورة تتكلم: تشكيلة سمك تملأ المساحة، والعنوان والأرقام واضحة في الأسفل.",
    ],
    scope: ["شعار", "بوستر إعلاني"],
    images: [
      { src: moloukLogo, title: "شعار ملوك البحر", alt: "شعار مطعم ملوك البحر: سمكة يعلوها تاج" },
      { src: sea, title: "سمك طازج من البحر", alt: "بوستر أسماك طازجة لمطعم ملوك البحر" },
    ],
  },
  {
    slug: "security-camera-ads",
    title: "إعلانات كاميرات المراقبة",
    client: "كاميرات مراقبة",
    category: "social",
    type: "إعلان منتج",
    summary: "تصميمان لنفس المنتج: واحد يخاطب صاحب البيت، وآخر يركز على المواصفات.",
    details: [
      "المنتج واحد لكن المشتري مختلف. الأول نهاري هادئ عنوانه أمان البيت، والثاني ليلي يستعرض المزايا التقنية.",
      "في الاثنين يظهر السعر والعرض بوضوح حتى لا يحتاج العميل إلى السؤال عنهما.",
    ],
    scope: ["إعلان منتج", "عرض سعري", "بوست إعلاني"],
    images: [
      { src: homeCam, title: "أمان بيتك في إيدك", alt: "إعلان كاميرا مراقبة منزلية بانورامية مزدوجة" },
      { src: cam, title: "كاميرا بانورامية", alt: "إعلان مواصفات كاميرا مراقبة بانورامية مزدوجة" },
    ],
  },
  {
    slug: "mandi-helwan-poster",
    title: "بوستر مندي حلوان",
    client: "مندي حلوان",
    category: "social",
    type: "بوست إعلاني",
    summary: "بوستر لمطعم مندي يجمع الطبق الرئيسي وأنواع اللحوم وطرق الطلب.",
    details: ["الطبق في المنتصف بإضاءة دافئة على خلفية نار الحطب، وحوله الأنواع المتاحة برموز صغيرة، والعنوان والهاتف في شريط سفلي سهل القراءة."],
    scope: ["بوست إعلاني", "ترتيب المعلومات"],
    images: [{ src: mandi, title: "مندي على أصوله", alt: "بوستر مطعم مندي حلوان يعرض طبق مندي على الحطب" }],
  },
  {
    slug: "elromany-apt-offers",
    title: "عروض الروماني للمعدات",
    client: "الروماني للمعدات",
    category: "social",
    type: "بوست عروض",
    summary: "صناديق المعدات نفسها رُصّت على شكل شجرة عيد لإعلان عروض الموسم.",
    details: ["منتجات المعدات صعبة العرض في موسم الأعياد. الحل كان بناء الشجرة من الصناديق ذاتها، فبقي المنتج هو البطل ووصلت فكرة الموسم في لحظة."],
    scope: ["فكرة موسمية", "بوست عروض"],
    images: [{ src: tree, title: "عروض خاصة", alt: "بوستر شجرة عيد من صناديق معدات APT لدى الروماني" }],
  },
  {
    slug: "alalameya-business-card",
    title: "كارت العالمية",
    client: "العالمية",
    category: "brand",
    type: "كارت شخصي",
    summary: "كارت يحمل شعار العالمية كاملاً: الشارع والأعمدة وطاولة الفريق.",
    details: ["الشعار نفسه يحكي ما نفعله: شارع وأعمدة إنارة عليها لافتات، وطاولة عمل يجتمع حولها الفريق. لذلك تُرك الكارت أبيض وبسيطاً ليأخذ الشعار كل الانتباه."],
    scope: ["هوية بصرية", "كارت شخصي"],
    images: [{ src: card, title: "تصميم الكارت", alt: "كارت العالمية للدعاية والإعلان على خلفية صفراء" }],
  },
];

const toItem = (project: Project, image: WorkImage, i: number): WorkItem => {
  const { slug, title, client, category, type, summary, url } = project;
  return { ...image, id: `${slug}-${i}`, project: { slug, title, client, category, type, summary, url } };
};

/** كل الصور، بترتيب متنوع: صورة من كل مشروع ثم التي تليها */
export const works: WorkItem[] = Array.from({ length: Math.max(...projects.map((p) => p.images.length)) }, (_, i) =>
  projects.flatMap((p) => {
    const image = p.images[i];
    return image ? [toItem(p, image, i)] : [];
  }),
).flat();

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export function worksByCategory(category: WorkCategory) {
  return works.filter((w) => w.project.category === category);
}

/** أرقام محسوبة من الأعمال المنشورة أعلاه، فلا تحتاج إلى تحديث يدوي */
const internal = new Set(["العالمية", "كاميرات مراقبة"]);
export const clients = [...new Set(projects.map((p) => p.client))].filter((c) => !internal.has(c));
export const stats = [
  { value: String(works.length), label: "تصميماً وعملاً في المعرض" },
  { value: String(clients.length), label: "عملاء تظهر أعمالهم هنا" },
  { value: String(projects.filter((p) => p.url).length), label: "مواقع منشورة يمكنك تجربتها" },
  { value: "24", label: "ساعة نستقبل فيها رسائلك يومياً" },
];
