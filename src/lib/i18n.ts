export type Lang = "zh" | "en";

export type I18nKey =
  | "join"
  | "favorites"
  | "cart"
  | "search"
  | "searchPlaceholder"
  | "pasteLinkPlaceholder"
  | "albumTitle"
  | "step1Title"
  | "step1Desc"
  | "step2Title"
  | "step2Desc"
  | "step3Title"
  | "step3Desc"
  | "step4Title"
  | "step4Desc"
  | "step5Title"
  | "step5Desc"
  | "recommended"
  | "recommendedHot"
  | "shopNow"
  | "shop"
  | "items"
  | "hotZone"
  | "buyNow"
  | "qc"
  | "options"
  | "size"
  | "color"
  | "addToCart"
  | "shipping"
  | "returns"
  | "support"
  | "shippingTime"
  | "returnsWindow"
  | "supportDesc"
  | "joinTitle"
  | "joinSubtitle"
  | "name"
  | "contact"
  | "contactPlaceholder"
  | "noteOptional"
  | "notePlaceholder"
  | "cancel"
  | "submit"
  | "submitted"
  | "submittedDesc"
  | "close";

export const dict: Record<Lang, Record<I18nKey, string>> = {
  zh: {
    join: "欢迎加盟",
    favorites: "收藏",
    cart: "购物车",
    search: "搜索",
    searchPlaceholder: "搜索",
    pasteLinkPlaceholder: "请输入微店、1688 等链接",
    albumTitle: "Shopping Own Panda Album",
    step1Title: "1.Select Products",
    step1Desc: "在商品页选中你要的款式（演示用，后续接真实数据）。",
    step2Title: "2.Order Product",
    step2Desc: "提交你的选择，生成订单并开始流程（演示用）。",
    step3Title: "3.Purchasing Warehouse",
    step3Desc: "进入仓库完成整理与出库准备（演示用）。",
    step4Title: "4.Quality Assurance",
    step4Desc: "完成质检与包装，确保每个订单状态良好。",
    step5Title: "5.Global Transportation",
    step5Desc: "出库后提供物流信息，跟踪你的包裹运输进度。",
    recommended: "推荐",
    recommendedHot: "春季热卖推荐",
    shopNow: "立即购买",
    shop: "商店",
    items: "件商品",
    hotZone: "热卖区",
    buyNow: "Buy Now",
    qc: "QC",
    options: "选项",
    size: "尺码",
    color: "颜色",
    addToCart: "加入购物车",
    shipping: "配送",
    returns: "退换",
    support: "支持",
    shippingTime: "3–7 个工作日",
    returnsWindow: "14 天内可退换",
    supportDesc: "随时邮件联系",
    joinTitle: "欢迎加盟",
    joinSubtitle: "先做前端提交效果；后续可接入真实后端。",
    name: "称呼",
    contact: "联系方式",
    contactPlaceholder: "微信 / Telegram / 邮箱",
    noteOptional: "备注（可选）",
    notePlaceholder: "简单描述你的需求/渠道/合作方式…",
    cancel: "取消",
    submit: "提交申请",
    submitted: "已提交",
    submittedDesc: "我们会通过你填写的联系方式尽快联系你。",
    close: "关闭",
  },
  en: {
    join: "Join Us",
    favorites: "Favorites",
    cart: "Cart",
    search: "Search",
    searchPlaceholder: "search",
    pasteLinkPlaceholder: "Paste the link from Weidian, 1688, etc.",
    albumTitle: "Shopping Own Panda Album",
    step1Title: "1.Select Products",
    step1Desc: "Pick the items you want on the product page (mock data for now).",
    step2Title: "2.Order Product",
    step2Desc: "Submit your selection to generate an order and start the flow (demo).",
    step3Title: "3.Purchasing Warehouse",
    step3Desc: "Items move into the warehouse for preparation (demo).",
    step4Title: "4.Quality Assurance",
    step4Desc: "Quality check and careful packing to keep every order right.",
    step5Title: "5.Global Transportation",
    step5Desc: "Tracking info is provided after dispatch to follow your parcel.",
    recommended: "RECOMMENDED",
    recommendedHot: "RECOMMENDED HOT PRODUCTS IN SPRING",
    shopNow: "SHOP NOW",
    shop: "Shop",
    items: "items",
    hotZone: "Hot Zone",
    buyNow: "Buy Now",
    qc: "QC",
    options: "Options",
    size: "Size",
    color: "Color",
    addToCart: "Add to cart",
    shipping: "Shipping",
    returns: "Returns",
    support: "Support",
    shippingTime: "3–7 business days",
    returnsWindow: "14-day return window",
    supportDesc: "Email us anytime",
    joinTitle: "Join Us",
    joinSubtitle: "Front-end demo now; we can wire a backend later.",
    name: "Name",
    contact: "Contact",
    contactPlaceholder: "WeChat / Telegram / Email",
    noteOptional: "Note (optional)",
    notePlaceholder: "Describe your needs / channel / collaboration…",
    cancel: "Cancel",
    submit: "Submit",
    submitted: "Submitted",
    submittedDesc: "We’ll reach out via your contact info soon.",
    close: "Close",
  },
};

export function t(lang: Lang, key: I18nKey) {
  return dict[lang][key];
}

