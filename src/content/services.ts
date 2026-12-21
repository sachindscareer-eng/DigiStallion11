// The six service verticals from the brief (section 5).
// `ready: false` hides a vertical from menus, the sitemap and the build
// until the team confirms it is ready for commercial delivery.

import type { IconName } from "@/components/Icon";

export type Service = {
  slug: string;
  ready: boolean;
  icon: IconName;
  title: string;
  short: string;
  /** Full <title>, 60 characters or fewer, main search term first. */
  seoTitle: string;
  /** 155 characters or fewer, main search term in the first sentence. */
  metaDescription: string;
  /** The search term this page targets, written to start a heading: "ecommerce SEO". */
  keyword: string;
  /** The page's H1: contains the main search term. */
  h1: string;
  /** Short creative line, used in the service explorer on /services/. */
  headline: string;
  intro: string;
  /** Long-form explainer: the question searchers ask, answered in plain English. */
  overview: { title: string; body: string[] };
  problems: string[];
  includes: { title: string; text: string }[];
  process: { title: string; text: string }[];
  /** Only platforms the team already works in. */
  platforms?: string[];
  outcomes: string[];
  models: { projects: string[]; managed: string[] };
  faqs: { q: string; a: string }[];
  relatedSolutions: string[];
};

export const services: Service[] = [
  {
    slug: "performance-marketing",
    ready: true,
    icon: "target",
    title: "Performance Marketing",
    short: "Google and Meta campaigns run for profitable sales, not just clicks.",
    seoTitle: "Ecommerce PPC Agency UK | Google & Meta Ads | DigiStallion",
    metaDescription:
      "UK ecommerce PPC agency managing Google Ads, Google Shopping and Meta Ads for online stores. Tracking you can trust, spend tied to margin, plain-English reports.",
    keyword: "ecommerce PPC",
    h1: "Ecommerce PPC agency for ads that pay their way",
    headline: "Paid advertising that pays its way",
    intro:
      "DigiStallion is a UK ecommerce PPC agency. We plan, run and improve Google Ads, Google Shopping and Meta Ads campaigns for online stores, tie every decision to orders and margin, and show you what we changed and why.",
    overview: {
      title: "What is ecommerce PPC management?",
      body: [
        "Ecommerce PPC (pay-per-click) management is the day-to-day work of running paid search and paid social campaigns for an online store: deciding which products to advertise, how much to bid, which audiences to reach and which ads to show, then adjusting all of it as sales data comes in.",
        "For an online shop, PPC is different from lead generation. You are advertising hundreds or thousands of products with different prices, margins and stock levels. Google Shopping and Performance Max rely on your product feed, so feed quality affects results as much as bids do. And because the goal is profitable orders, not form fills, success is measured in revenue, return on ad spend and cost per order.",
        "As an ecommerce PPC agency we start with tracking. If GA4, Google Ads and Meta are not recording purchases correctly, every later decision is a guess. Once the numbers are right, we structure campaigns around your best-selling categories and products, cut spend on products that rarely convert, and test new audiences and creative on a regular schedule.",
        "You keep full ownership of your ad accounts. Every change goes into a change log you can read, and the monthly report explains in plain English what happened, why, and what we plan to do next.",
      ],
    },
    problems: [
      "Ad costs keep rising while sales stay flat.",
      "You are not sure the conversion figures in your ad accounts are right.",
      "Shopping campaigns spend on products that rarely sell.",
      "Nobody has time to test new audiences and creatives properly.",
    ],
    includes: [
      { title: "Google Ads", text: "Search and Performance Max campaigns structured around your best-selling categories." },
      { title: "Google Shopping", text: "Product-level bidding and feed improvements so spend follows the products that sell." },
      { title: "Meta Ads", text: "Prospecting and retargeting on Facebook and Instagram, with fresh creative tested regularly." },
      { title: "Remarketing", text: "Bring back visitors and past customers with relevant products and offers." },
      { title: "Paid advertising audits", text: "A written review of your accounts: wasted spend, missed opportunities and quick fixes." },
      { title: "Conversion tracking", text: "GA4, Google Ads and Meta tracking set up and checked, so the numbers can be trusted." },
      { title: "Campaign optimisation", text: "Weekly changes to bids, budgets, audiences and ads, recorded in a change log you can read." },
    ],
    process: [
      { title: "Audit and tracking check", text: "We review your Google Ads, Meta and GA4 accounts, find wasted spend and confirm purchases are tracked correctly." },
      { title: "Plan and restructure", text: "Campaigns are rebuilt around your best-selling categories, margins and stock, with clear budgets for each." },
      { title: "Launch and optimise weekly", text: "Bids, budgets, audiences, search terms and creative are adjusted every week, and each change is logged." },
      { title: "Report and scale", text: "A monthly plain-English report on revenue, ROAS and cost per order, and a plan for where to spend next." },
    ],
    platforms: ["Google Ads", "Google Shopping", "Performance Max", "Meta Ads", "Facebook", "Instagram", "Google Merchant Center", "GA4"],
    outcomes: [
      "Spend directed at the products and audiences that make money",
      "Tracking you can rely on before any budget decision",
      "A monthly report that explains results in plain English",
    ],
    models: {
      projects: ["Paid advertising audit", "Conversion tracking setup", "Account restructure"],
      managed: ["Google Ads management", "Meta Ads management", "Shopping and feed management"],
    },
    faqs: [
      {
        q: "Do you need access to our ad accounts?",
        a: "Yes. We work inside your own Google Ads, Meta and Analytics accounts, so you keep ownership of every account, campaign and piece of data.",
      },
      {
        q: "How long before we see results?",
        a: "Tracking fixes and wasted-spend cuts often show within the first few weeks. New campaigns usually need one to three months of data before results settle.",
      },
      {
        q: "Is there a minimum ad budget?",
        a: "We will discuss this on a consultation call, as it depends on your products, margins and goals.",
      },
      {
        q: "What does an ecommerce PPC agency do?",
        a: "An ecommerce PPC agency plans, runs and improves paid campaigns for online stores, mainly Google Ads, Google Shopping and Meta Ads. The work covers tracking, campaign structure, product feeds, bids, budgets, audiences, ad creative and reporting, all judged by orders and margin.",
      },
      {
        q: "Google Shopping or Meta Ads: which is better for an online store?",
        a: "They do different jobs. Google Shopping reaches people already searching for your products, so it often converts well. Meta Ads find new customers who were not searching yet, and suit products that sell on looks or story. Most stores do best with both, in a balance we set from your data.",
      },
      {
        q: "How do you report on PPC results?",
        a: "You get a monthly report in plain English covering spend, revenue, return on ad spend and cost per order, what we changed and what we plan next. You can also read the change log at any time.",
      },
    ],
    relatedSolutions: ["grow-ecommerce-sales", "improve-website-conversions"],
  },
  {
    slug: "ecommerce-websites",
    ready: true,
    icon: "store",
    title: "Ecommerce Websites",
    short: "Shopify and WooCommerce stores designed, built and looked after.",
    seoTitle: "Shopify & WooCommerce Agency UK | DigiStallion",
    metaDescription:
      "UK Shopify and WooCommerce agency for ecommerce web design, development, speed fixes, landing pages and conversion rate optimisation. Book a free consultation.",
    keyword: "Shopify and WooCommerce",
    h1: "Shopify and WooCommerce agency for stores that sell",
    headline: "An online store that is quick, clear and easy to buy from",
    intro:
      "DigiStallion is a UK Shopify and WooCommerce agency. We design, build and maintain ecommerce websites, and improve the ones you already have, so there are fewer obstacles between a visitor and an order.",
    overview: {
      title: "What does an ecommerce web design agency do?",
      body: [
        "An ecommerce web design and development agency builds and improves the online store itself: the theme, product and category pages, navigation, basket and checkout, plus the apps, plugins and integrations that keep it running.",
        "A good store is more than a nice design. It has to load quickly on a phone, make products easy to find and compare, answer buyer questions on the product page and take people to checkout with as few steps as possible. Every extra second of loading and every confusing step costs orders.",
        "We work on Shopify and WooCommerce. Shopify suits brands that want a hosted platform with less technical upkeep. WooCommerce, which runs on WordPress, gives more control over hosting and custom features. We will give you a straight recommendation based on your catalogue, integrations and team, not on what is easiest for us to build.",
        "Most of our website work starts with an existing store. We review it first, list what is slowing visitors down, and agree the order of fixes with you. After launch, we can look after updates, backups, speed and ongoing conversion rate optimisation, so small fixes never wait weeks for a free developer.",
      ],
    },
    problems: [
      "The store is slow, especially on mobile.",
      "Visitors browse but do not reach the checkout.",
      "Small fixes wait weeks because there is no developer to hand.",
      "Campaigns need landing pages the current theme cannot produce.",
    ],
    includes: [
      { title: "Shopify development and support", text: "Theme builds, app set-up and changes to your existing Shopify store." },
      { title: "WooCommerce development and support", text: "Builds, plugin set-up and ongoing fixes for WordPress stores." },
      { title: "Ecommerce website design", text: "Product, category and checkout pages designed around how people shop." },
      { title: "Landing page development", text: "Fast pages for campaigns, launches and seasonal offers." },
      { title: "Website maintenance", text: "Updates, backups, monitoring and a named person to send fixes to." },
      { title: "Website performance optimisation", text: "Faster pages through image, script and app clean-up." },
      { title: "Conversion rate optimisation", text: "Find where visitors drop off, then test changes that remove the friction." },
    ],
    process: [
      { title: "Store review", text: "We look at speed, mobile layout, product pages, navigation and checkout, and list what is costing you orders." },
      { title: "Plan and design", text: "Page designs and a scope of work agreed with you before any build starts, with a clear cost." },
      { title: "Build and test", text: "Development on a staging copy, tested on real phones and browsers before it goes live." },
      { title: "Launch and look after", text: "A careful launch, then updates, backups, monitoring and ongoing improvements if you want them." },
    ],
    platforms: ["Shopify", "WooCommerce", "WordPress"],
    outcomes: [
      "A store that loads quickly on mobile",
      "Clear product pages and a simpler path to checkout",
      "Fixes handled without waiting for a free developer",
    ],
    models: {
      projects: ["New store build", "Landing page development", "Website fixes", "Speed improvements"],
      managed: ["Website management", "Ongoing conversion rate optimisation"],
    },
    faqs: [
      {
        q: "Do you work on stores you did not build?",
        a: "Yes. Most of our website work starts with an existing Shopify or WooCommerce store. We review it first so you know what we will change and why.",
      },
      {
        q: "Shopify or WooCommerce: which should we choose?",
        a: "It depends on your catalogue, integrations and team. We will give you a straight recommendation after a short consultation.",
      },
      {
        q: "How long does a new Shopify or WooCommerce store take to build?",
        a: "It depends on the number of pages, products, integrations and custom features. We agree a timeline with you during scoping, before any work starts, so you know the launch date in advance.",
      },
      {
        q: "Can you make our store faster?",
        a: "Usually, yes. Slow stores are most often caused by large images, too many apps or plugins, and heavy scripts. We measure the store first, fix the biggest causes, then measure again so you can see the difference.",
      },
      {
        q: "Do you offer ongoing website support?",
        a: "Yes. Website management covers updates, backups, monitoring and small changes, with a named person to send fixes to. It can be combined with ongoing conversion rate optimisation.",
      },
      {
        q: "Will the new store be good for SEO?",
        a: "We build with search in mind: clean page structure, fast loading, sensible URLs and proper titles and descriptions. If you are moving platforms, we plan redirects so existing rankings are protected.",
      },
    ],
    relatedSolutions: ["launch-your-online-store", "improve-website-conversions"],
  },
  {
    slug: "organic-growth-seo",
    ready: true,
    icon: "search",
    title: "Organic Growth & SEO",
    short: "Be found on Google for the products and categories you sell.",
    seoTitle: "Ecommerce SEO Agency UK for Online Stores | DigiStallion",
    metaDescription:
      "UK ecommerce SEO agency for Shopify and WooCommerce stores: technical SEO, category and product page optimisation, keyword research and content that ranks.",
    keyword: "ecommerce SEO",
    h1: "Ecommerce SEO agency for stores that want to rank",
    headline: "More of the right shoppers from search",
    intro:
      "DigiStallion is a UK ecommerce SEO agency. We help online stores rank on Google for the searches that lead to sales, with a healthy technical base, category and product pages written for buyers, and content that answers real questions.",
    overview: {
      title: "What is ecommerce SEO?",
      body: [
        "Ecommerce SEO is search engine optimisation for online stores. The aim is to get your category and product pages ranking on Google, and in AI search answers, for the searches people make when they are ready to buy, such as \"women's waterproof walking boots\" rather than \"how to choose boots\".",
        "It differs from SEO for a service business in a few important ways. Stores have hundreds or thousands of pages, many of them similar, so crawling, indexing, duplicate content, faceted navigation and site structure matter far more. Category pages usually carry the most valuable rankings, and product pages need unique copy instead of the supplier's description that every other retailer uses.",
        "Our ecommerce SEO work has three parts. Technical SEO makes sure search engines can crawl, index and understand the store, with fast pages and correct structured data. On-page optimisation targets each category and product page at a clear set of keywords, grouped by search intent and commercial value. Content strategy adds buying guides and articles that answer real customer questions and link back to the pages that sell.",
        "Every month you see rankings, organic clicks and organic revenue, so the work is judged on sales, not on traffic alone.",
      ],
    },
    problems: [
      "Category and product pages do not rank for the terms people actually search.",
      "Technical issues stop pages being crawled or indexed.",
      "Content is written without a keyword plan.",
      "Nobody is watching search performance month to month.",
    ],
    includes: [
      { title: "Ecommerce SEO", text: "A search plan built around your categories, products and margins." },
      { title: "Technical SEO", text: "Crawling, indexing, site structure, speed and structured data checked and fixed." },
      { title: "Product and category page optimisation", text: "Titles, descriptions and on-page copy written for shoppers and search engines." },
      { title: "Keyword research", text: "The searches your customers use, grouped by intent and value." },
      { title: "Content strategy", text: "Buying guides and articles that support your key category pages." },
      { title: "Search performance monitoring", text: "Monthly tracking of rankings, clicks and organic revenue." },
    ],
    process: [
      { title: "SEO audit", text: "A full check of crawling, indexing, speed, structure and on-page SEO, with fixes ranked by impact." },
      { title: "Keyword research", text: "The searches your customers use, grouped by intent and mapped to the category and product pages that should rank." },
      { title: "Fix and optimise", text: "Technical fixes, then titles, descriptions, headings and copy improved page by page, starting with the highest-value categories." },
      { title: "Content and monitoring", text: "Buying guides that support key categories, and a monthly report on rankings, clicks and organic revenue." },
    ],
    platforms: ["Shopify", "WooCommerce", "Google Search Console", "GA4"],
    outcomes: [
      "A store search engines can crawl and understand",
      "Category pages aimed at searches with buying intent",
      "A clear monthly view of organic traffic and sales",
    ],
    models: {
      projects: ["SEO audit", "Keyword research", "Technical fixes"],
      managed: ["Ecommerce SEO", "Content production", "Search performance monitoring"],
    },
    faqs: [
      {
        q: "How long does SEO take?",
        a: "Technical fixes can help within weeks. Ranking for competitive category terms usually takes several months of steady work.",
      },
      {
        q: "Why do category pages matter so much for ecommerce SEO?",
        a: "Category pages match the broad, high-intent searches shoppers make, such as \"oak dining tables\", and they link to many products at once. Ranking a strong category page often brings more sales than ranking any single product.",
      },
      {
        q: "Can you do SEO for Shopify and WooCommerce stores?",
        a: "Yes. Both platforms can rank well. Each has its own common issues, such as duplicate product URLs on Shopify or plugin bloat on WooCommerce, and we fix them as part of the technical work.",
      },
      {
        q: "Do you write product descriptions for SEO?",
        a: "Yes. Unique product and category copy, written for shoppers first, is part of our on-page work. Copying the supplier's description leaves your pages identical to other retailers'.",
      },
      {
        q: "How do you measure ecommerce SEO success?",
        a: "By organic revenue and orders first, then rankings and clicks for the keywords that matter. You see all three in a monthly report, with what we did and what comes next.",
      },
      {
        q: "Can you help after a site migration or a drop in traffic?",
        a: "Yes. We check redirects, indexing, lost pages and ranking changes to find the cause, then fix the issues that cost the most traffic first.",
      },
    ],
    relatedSolutions: ["grow-ecommerce-sales", "expand-beyond-amazon"],
  },
  {
    slug: "creative-content",
    ready: true,
    icon: "image",
    title: "Creative & Content",
    short: "Product images, ad creatives and copy that help people choose.",
    seoTitle: "Ecommerce Content & Product Image Services | DigiStallion",
    metaDescription:
      "Ecommerce content and creative services: product image editing, product descriptions, ad creatives, banners and social content for UK online stores.",
    keyword: "ecommerce content",
    h1: "Ecommerce content and creative that sells the product",
    headline: "Creative that sells the product",
    intro:
      "Clear product images, consistent graphics and well-written product descriptions make buying decisions easier. Our ecommerce content and creative services produce them at the pace your store and campaigns need.",
    overview: {
      title: "Why ecommerce content and creative matter",
      body: [
        "Online, shoppers cannot pick up the product. Images, graphics and words do the job a shop assistant would: showing the detail, answering the questions and giving people the confidence to buy. When those are inconsistent or thin, conversion rates and ad performance both suffer.",
        "Ecommerce creative covers the visual side: product image editing (background removal, retouching, resizing and consistent framing), infographics and size guides for product pages, website banners, and advertising creatives sized for Google and Meta placements. Fresh ad creative matters because audiences tire of the same image quickly, and results fall when ads run unchanged for months.",
        "Ecommerce content covers the written side: original product descriptions, category copy, emails, guides and landing page text. Original copy helps SEO, because search engines rarely rank pages that repeat the supplier's description used by every other retailer. It also lets you answer the questions your customers actually ask, in your own brand voice.",
        "We work from the images and brand guidelines you already have, and deliver to an agreed schedule, as one-off packs or as ongoing monthly support.",
      ],
    },
    problems: [
      "Product images are inconsistent across the catalogue.",
      "Ads run with the same creative for months.",
      "Product descriptions are copied from suppliers.",
      "Banners and social posts are made in a rush before every promotion.",
    ],
    includes: [
      { title: "Product image editing", text: "Background removal, retouching, resizing and consistent framing." },
      { title: "Ecommerce graphics", text: "Infographics, size guides and feature callouts for product pages." },
      { title: "Advertising creatives", text: "Static and simple motion ads sized for Google and Meta placements." },
      { title: "Website banners", text: "Homepage, category and promotional banners in your brand style." },
      { title: "Product descriptions", text: "Original copy that answers buyer questions and supports SEO." },
      { title: "Social media creatives", text: "Posts and stories that match your campaigns." },
      { title: "Marketing content", text: "Emails, guides and landing page copy written in your brand voice." },
    ],
    process: [
      { title: "Brief", text: "We agree what is needed, the brand style, the formats and sizes, and the delivery dates." },
      { title: "First batch", text: "A first set of images, creatives or copy for your feedback, so the style is right before volume work starts." },
      { title: "Produce at pace", text: "Work delivered on the agreed schedule, checked for consistency across the whole catalogue." },
      { title: "Refresh and test", text: "New ad creative on a regular cycle, with results shared so the next batch builds on what worked." },
    ],
    outcomes: [
      "A consistent, professional catalogue",
      "Fresh creative ready for every campaign",
      "Original product copy written for your customers",
    ],
    models: {
      projects: ["Product image editing", "Catalogue copywriting", "Campaign creative packs"],
      managed: ["Monthly creative support", "Ongoing content production"],
    },
    faqs: [
      {
        q: "Do you photograph products?",
        a: "Our creative service starts from the images you have. Tell us what you need and we will confirm what we can provide.",
      },
      {
        q: "What product image editing do you offer?",
        a: "Background removal, retouching, colour correction, resizing and consistent framing, so every product in your catalogue looks like part of the same shop and meets marketplace image rules where needed.",
      },
      {
        q: "Are your product descriptions written for SEO?",
        a: "Yes. Each description is original, answers the questions buyers ask and includes the terms people search for, written naturally for shoppers first.",
      },
      {
        q: "How often should we refresh our ad creative?",
        a: "It depends on spend and audience size, but results usually fall when the same ads run for months. We agree a refresh cycle based on your ad data and deliver new creative on that schedule.",
      },
      {
        q: "Can you work to our brand guidelines?",
        a: "Yes. We work to your existing fonts, colours, tone of voice and image style. If you do not have written guidelines, we document the style during the first batch so everything stays consistent.",
      },
    ],
    relatedSolutions: ["grow-ecommerce-sales", "build-your-ecommerce-marketing-team"],
  },
  {
    slug: "retention-automation",
    ready: true,
    icon: "repeat",
    title: "Customer Retention & Automation",
    short: "Email, CRM and automated journeys that bring customers back.",
    seoTitle: "Ecommerce Email Marketing Agency UK | DigiStallion",
    metaDescription:
      "UK ecommerce email marketing agency: abandoned basket flows, retention campaigns, CRM integration and marketing automation that bring customers back.",
    keyword: "ecommerce email marketing",
    h1: "Ecommerce email marketing that brings customers back",
    headline: "Turn first orders into repeat customers",
    intro:
      "Winning a new customer costs more than keeping one. As an ecommerce email marketing and automation agency, we set up the emails, automated flows and CRM connections that keep customers buying, without adding work for your team.",
    overview: {
      title: "What is ecommerce email marketing and automation?",
      body: [
        "Ecommerce email marketing is how an online store keeps talking to the people who have visited or bought: welcome emails for new subscribers, reminders for abandoned baskets, follow-ups after a purchase, and campaigns for launches, promotions and seasonal moments.",
        "Automation is what makes it work without constant effort. Automated flows are triggered by what a customer does, such as signing up, leaving a basket or reaching the point where they usually reorder, and they run in the background every day. Campaigns are the planned sends on top: new products, offers and stories that give people a reason to come back.",
        "Retention matters because repeat customers cost far less to reach than new ones, and they often spend more over time. A store that only advertises for first orders is paying full price for every sale. Well-built email flows recover revenue from abandoned baskets and turn one-off buyers into regular customers.",
        "We also connect your store, forms and CRM so customer data stays in one place, and add practical AI steps, such as tagging enquiries or drafting replies, where they save time. A person always checks the output.",
      ],
    },
    problems: [
      "Abandoned baskets are not followed up.",
      "Customers buy once and are never contacted again.",
      "Customer data sits in separate systems that do not talk to each other.",
      "Email campaigns go out irregularly, when someone has time.",
    ],
    includes: [
      { title: "Ecommerce email marketing", text: "Planned campaigns for launches, promotions and seasonal moments." },
      { title: "Abandoned basket recovery", text: "Timed reminders that bring shoppers back to complete their order." },
      { title: "Customer retention campaigns", text: "Post-purchase, replenishment and win-back sequences." },
      { title: "CRM integration", text: "Connect your store, forms and CRM so customer data stays in one place." },
      { title: "Marketing automation", text: "Welcome, browse and post-purchase flows that run in the background." },
      { title: "AI-powered workflows", text: "Practical AI steps, such as tagging enquiries or drafting replies, checked by a person." },
      { title: "Customer journey automation", text: "Map the journey from first visit to repeat order, then automate the key steps." },
    ],
    process: [
      { title: "Review your setup", text: "We look at your email platform, existing flows, list health, store integration and customer data." },
      { title: "Build the core flows", text: "Welcome, abandoned basket, browse and post-purchase flows set up first, as they earn from day one." },
      { title: "Plan campaigns", text: "A campaign calendar for launches, promotions and seasonal moments, written in your brand voice." },
      { title: "Measure and improve", text: "Monthly reporting on email revenue, flow performance and repeat purchase, with tests to improve each flow." },
    ],
    outcomes: [
      "Revenue from baskets that would otherwise be lost",
      "Regular contact with existing customers",
      "Customer data connected across your tools",
    ],
    models: {
      projects: ["Email flow set-up", "CRM integration", "Abandoned basket recovery set-up"],
      managed: ["Email marketing", "Automation management"],
    },
    faqs: [
      {
        q: "Which email and CRM platforms do you work with?",
        a: "Tell us what you use today. We will confirm on a call whether we can work with it or recommend a better fit.",
      },
      {
        q: "What is an abandoned basket email?",
        a: "It is an automated reminder sent to a shopper who added products to their basket but did not check out. A short, well-timed series of reminders brings back a share of those orders that would otherwise be lost.",
      },
      {
        q: "Which email flows should an online store set up first?",
        a: "Usually welcome, abandoned basket, browse abandonment and post-purchase flows. They are triggered by customer actions, run every day without extra work and tend to earn the most for the effort.",
      },
      {
        q: "How often should we email our customers?",
        a: "Often enough to stay in mind, not so often that people unsubscribe. The right frequency depends on your products and list. We set a calendar, watch engagement and adjust.",
      },
      {
        q: "Do you handle email design and copy?",
        a: "Yes. We plan, write and design campaigns and flows in your brand voice, and you approve them before they go out.",
      },
    ],
    relatedSolutions: ["grow-ecommerce-sales", "outsource-your-ecommerce-operations"],
  },
  {
    slug: "ecommerce-operations",
    ready: true,
    icon: "boxes",
    title: "Ecommerce Operations & Support",
    short: "Product uploads, catalogues, feeds and reporting handled for you.",
    seoTitle: "Ecommerce Operations Support & Product Uploads | DigiStallion",
    metaDescription:
      "Outsourced ecommerce operations for UK online stores: product uploads, catalogue management, product feed management, Google Merchant Center fixes and reporting.",
    keyword: "ecommerce operations",
    h1: "Ecommerce operations support, handled for you",
    headline: "The day-to-day work of running a store, handled",
    intro:
      "Product uploads, catalogue updates, product feeds and reports take hours every week. Our ecommerce operations support takes on that work so your team can focus on products, suppliers and customers.",
    overview: {
      title: "What is outsourced ecommerce operations support?",
      body: [
        "Ecommerce operations are the routine tasks that keep an online store accurate and selling: adding new products, updating prices and stock, organising collections, keeping product feeds clean for Google Shopping, fixing Merchant Center errors and pulling together the weekly sales figures.",
        "None of it is glamorous, but all of it affects revenue. A product that waits two weeks to go live cannot sell. A feed with missing attributes or a Merchant Center disapproval keeps products out of Shopping ads. Inconsistent catalogue data confuses shoppers and search engines alike.",
        "Outsourcing this work gives you trained people who already know Shopify, WooCommerce and Merchant Center, without recruiting, training and managing a full-time hire. We work inside your existing store admin, feeds and reporting tools with the access you give us, and follow your product data standards so every listing is complete and consistent.",
        "For larger catalogues or ongoing needs, dedicated ecommerce resources work as part of your team on an agreed number of hours each month, with a clear weekly view of what was done.",
      ],
    },
    problems: [
      "New products wait days or weeks to go live.",
      "Merchant Center errors keep products out of Shopping ads.",
      "Catalogue data is inconsistent between your store and your feeds.",
      "Nobody has a clear weekly view of sales and stock.",
    ],
    includes: [
      { title: "Product uploads", text: "New products added with complete titles, attributes, images and variants." },
      { title: "Catalogue management", text: "Prices, stock, collections and product data kept accurate." },
      { title: "Product feed management", text: "Clean, complete feeds for Google and other channels." },
      { title: "Google Merchant Center", text: "Account set-up, disapproval fixes and policy issues resolved." },
      { title: "Ecommerce reporting", text: "Regular reports on sales, products and channels." },
      { title: "Analytics and dashboards", text: "Dashboards that show the figures your team checks every week." },
      { title: "Dedicated ecommerce resources", text: "Trained assistants and specialists who work as part of your team." },
    ],
    process: [
      { title: "Agree the standards", text: "We document how your products should be listed: titles, attributes, images, variants and collections." },
      { title: "Get access and set up", text: "Access to your store, Merchant Center and reporting tools, with a shared task list for requests." },
      { title: "Handle the work", text: "Uploads, updates, feed fixes and reports completed on an agreed turnaround, checked before they go live." },
      { title: "Review weekly", text: "A weekly summary of what was done, open issues and the figures your team watches." },
    ],
    platforms: ["Shopify", "WooCommerce", "Google Merchant Center", "Google Shopping feeds"],
    outcomes: [
      "Products live faster and listed correctly",
      "Feeds and Merchant Center without errors",
      "A clear weekly view of how the store is doing",
    ],
    models: {
      projects: ["Product uploads", "Merchant Center troubleshooting", "Dashboard set-up"],
      managed: ["Catalogue management", "Feed management", "Ecommerce reporting"],
    },
    faqs: [
      {
        q: "Can you work inside our existing systems?",
        a: "Yes. We work in your store admin, Merchant Center and reporting tools with the access you give us.",
      },
      {
        q: "Can you upload products in bulk?",
        a: "Yes. We handle single products and large batches, with complete titles, descriptions, attributes, images and variants, following the listing standards we agree with you.",
      },
      {
        q: "Why are our products disapproved in Google Merchant Center?",
        a: "Common causes are missing or wrong product data, price or availability mismatches between the feed and the website, image problems and policy issues. We find the cause, fix the feed or site and request a review.",
      },
      {
        q: "What is product feed management?",
        a: "It is keeping the product data file that Google Shopping and other channels read complete, accurate and up to date. Better feed data means fewer errors and products that appear for the right searches.",
      },
      {
        q: "Is outsourcing cheaper than hiring an ecommerce assistant?",
        a: "Often, because you pay only for the hours and skills you need, without recruitment, training, holiday cover or management time. We will help you compare on a short call.",
      },
    ],
    relatedSolutions: ["outsource-your-ecommerce-operations", "build-your-ecommerce-marketing-team"],
  },
];

export const liveServices = services.filter((s) => s.ready);

export function getService(slug: string) {
  return liveServices.find((s) => s.slug === slug);
}
