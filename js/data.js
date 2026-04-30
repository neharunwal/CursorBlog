(() => {
  const techTopics = [
    { name: "Cloud Computing", category: "Cloud & Infrastructure", ref: "https://en.wikipedia.org/wiki/Cloud_computing" },
    { name: "Smartphones", category: "Digital Platforms", ref: "https://en.wikipedia.org/wiki/Smartphone" },
    { name: "Blockchain", category: "Fintech & Web3", ref: "https://en.wikipedia.org/wiki/Blockchain" },
    { name: "3D Printing", category: "Manufacturing Tech", ref: "https://en.wikipedia.org/wiki/3D_printing" },
    { name: "Machine Learning", category: "AI & Data", ref: "https://en.wikipedia.org/wiki/Machine_learning" },
    { name: "Deep Learning", category: "AI & Data", ref: "https://en.wikipedia.org/wiki/Deep_learning" },
    { name: "CRISPR", category: "Biotech & Health", ref: "https://en.wikipedia.org/wiki/CRISPR_gene_editing" },
    { name: "Internet of Things", category: "Cloud & Infrastructure", ref: "https://en.wikipedia.org/wiki/Internet_of_things" },
    { name: "Autonomous Vehicles", category: "Mobility & Transport", ref: "https://en.wikipedia.org/wiki/Self-driving_car" },
    { name: "Generative AI", category: "AI & Data", ref: "https://en.wikipedia.org/wiki/Generative_artificial_intelligence" },
    { name: "AR/VR", category: "Digital Platforms", ref: "https://en.wikipedia.org/wiki/Virtual_reality" },
    { name: "Quantum Computing", category: "Deep Tech Research", ref: "https://en.wikipedia.org/wiki/Quantum_computing" },
    { name: "Edge Computing", category: "Cloud & Infrastructure", ref: "https://en.wikipedia.org/wiki/Edge_computing" },
    { name: "5G", category: "Connectivity", ref: "https://en.wikipedia.org/wiki/5G" },
    { name: "Robotics", category: "Automation", ref: "https://en.wikipedia.org/wiki/Robot" },
    { name: "Cybersecurity", category: "Security", ref: "https://en.wikipedia.org/wiki/Computer_security" }
  ];

  const companies = [
    { name: "Tesla", ticker: "TSLA", category: "EV & Energy", ref: "https://en.wikipedia.org/wiki/Tesla,_Inc." },
    { name: "NVIDIA", ticker: "NVDA", category: "Semiconductors", ref: "https://en.wikipedia.org/wiki/Nvidia" },
    { name: "Uber", ticker: "UBER", category: "Mobility & Transport", ref: "https://en.wikipedia.org/wiki/Uber" },
    { name: "Airbnb", ticker: "ABNB", category: "Travel Platforms", ref: "https://en.wikipedia.org/wiki/Airbnb" },
    { name: "Spotify", ticker: "SPOT", category: "Media Platforms", ref: "https://en.wikipedia.org/wiki/Spotify" },
    { name: "Snowflake", ticker: "SNOW", category: "Cloud & Infrastructure", ref: "https://en.wikipedia.org/wiki/Snowflake_Inc." },
    { name: "OpenAI", ticker: null, category: "AI & Data", ref: "https://en.wikipedia.org/wiki/OpenAI" },
    { name: "SpaceX", ticker: null, category: "Space & Aerospace", ref: "https://en.wikipedia.org/wiki/SpaceX" },
    { name: "Palantir", ticker: "PLTR", category: "Enterprise Software", ref: "https://en.wikipedia.org/wiki/Palantir_Technologies" },
    { name: "Shopify", ticker: "SHOP", category: "E-commerce", ref: "https://en.wikipedia.org/wiki/Shopify" },
    { name: "Stripe", ticker: null, category: "Fintech & Web3", ref: "https://en.wikipedia.org/wiki/Stripe,_Inc." },
    { name: "Datadog", ticker: "DDOG", category: "Enterprise Software", ref: "https://en.wikipedia.org/wiki/Datadog" }
  ];

  const angles = [
    "history and breakthrough timeline",
    "adoption curve and market shifts",
    "global impact on productivity",
    "developer ecosystem growth",
    "business transformation patterns",
    "real-world implementation playbook",
    "benefits and practical trade-offs",
    "future direction and opportunities"
  ];

  const fallbackCovers = [
    "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/IBM_Q_system.jpg/1280px-IBM_Q_system.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Industrial_robot.jpg/1280px-Industrial_robot.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Waymo_self-driving_car.jpg/1280px-Waymo_self-driving_car.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Tesla_Model_3_parked%2C_front_driver_side.jpg/1280px-Tesla_Model_3_parked%2C_front_driver_side.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/NVIDIA_GTC_2019.jpg/1280px-NVIDIA_GTC_2019.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Falcon_Heavy_Demo_Mission_%2840101128651%29.jpg/1280px-Falcon_Heavy_Demo_Mission_%2840101128651%29.jpg"
  ];
  const techVisuals = {
    "Cloud Computing": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Server_Racks.jpg/1280px-Server_Racks.jpg",
    "Smartphones": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/IPhone_15_Pro_vector.svg/1280px-IPhone_15_Pro_vector.svg.png",
    "Blockchain": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Bitcoin.svg/1024px-Bitcoin.svg.png",
    "3D Printing": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/3D_printer_printing.jpg/1280px-3D_printer_printing.jpg",
    "Machine Learning": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Colored_neural_network.svg/1024px-Colored_neural_network.svg.png",
    "Deep Learning": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Artificial_Neural_Network.svg/1280px-Artificial_Neural_Network.svg.png",
    "CRISPR": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/CRISPR-Cas9.svg/1280px-CRISPR-Cas9.svg.png",
    "Internet of Things": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Internet_of_Things.jpg/1280px-Internet_of_Things.jpg",
    "Autonomous Vehicles": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Waymo_self-driving_car.jpg/1280px-Waymo_self-driving_car.jpg",
    "Generative AI": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/GPT_architecture.svg/1280px-GPT_architecture.svg.png",
    "AR/VR": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Virtual_Reality_Headset.jpg/1280px-Virtual_Reality_Headset.jpg",
    "Quantum Computing": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/IBM_Q_system.jpg/1280px-IBM_Q_system.jpg",
    "Edge Computing": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Server_Racks.jpg/1280px-Server_Racks.jpg",
    "5G": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/5G_cell_tower.jpg/1280px-5G_cell_tower.jpg",
    "Robotics": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Industrial_robot.jpg/1280px-Industrial_robot.jpg",
    "Cybersecurity": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Computer_keyboard_%2829434536180%29.jpg/1280px-Computer_keyboard_%2829434536180%29.jpg"
  };
  const companyVisuals = {
    "Tesla": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Tesla_Model_3_parked%2C_front_driver_side.jpg/1280px-Tesla_Model_3_parked%2C_front_driver_side.jpg",
    "NVIDIA": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/NVIDIA_GTC_2019.jpg/1280px-NVIDIA_GTC_2019.jpg",
    "Uber": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Uber_app_logo.svg/1024px-Uber_app_logo.svg.png",
    "Airbnb": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Airbnb_Logo_B%C3%A9lo.svg/1280px-Airbnb_Logo_B%C3%A9lo.svg.png",
    "Spotify": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Spotify_logo_with_text.svg/1280px-Spotify_logo_with_text.svg.png",
    "Snowflake": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Snowflake_Logo.svg/1280px-Snowflake_Logo.svg.png",
    "OpenAI": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/OpenAI_Logo.svg/1280px-OpenAI_Logo.svg.png",
    "SpaceX": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Falcon_Heavy_Demo_Mission_%2840101128651%29.jpg/1280px-Falcon_Heavy_Demo_Mission_%2840101128651%29.jpg",
    "Palantir": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/Palantir_logo.svg/1280px-Palantir_logo.svg.png",
    "Shopify": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Shopify_logo_2018.svg/1280px-Shopify_logo_2018.svg.png",
    "Stripe": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Stripe_Logo%2C_revised_2016.svg/1280px-Stripe_Logo%2C_revised_2016.svg.png",
    "Datadog": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/Datadog_logo.svg/1280px-Datadog_logo.svg.png"
  };

  const fmtDate = (d) => new Intl.DateTimeFormat("en-US", { weekday: "long", day: "2-digit", month: "long", year: "numeric" }).format(d);
  const toIsoDate = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const seed = (str) => {
    let h = 0;
    for (let i = 0; i < str.length; i += 1) h = (h * 31 + str.charCodeAt(i)) % 100000;
    return Math.abs(h);
  };
  const gradientFor = (str) => {
    const s = seed(str);
    const GOLDEN = 137.50776405003785;
    const hueA = (s * 1.73) % 360;
    const hueB = (hueA + GOLDEN + (s % 27)) % 360;
    const hueC = (hueB + GOLDEN + ((s * 3) % 33)) % 360;
    const satA = 62 + (s % 28);
    const satB = 58 + ((s * 5) % 34);
    const satC = 60 + ((s * 7) % 30);
    const lightA = 30 + ((s * 11) % 18);
    const lightB = 36 + ((s * 13) % 16);
    const lightC = 28 + ((s * 17) % 22);
    const angle = 110 + ((s * 19) % 120);
    return `linear-gradient(${angle}deg,hsl(${hueA.toFixed(1)} ${satA}% ${lightA}%),hsl(${hueB.toFixed(1)} ${satB}% ${lightB}%),hsl(${hueC.toFixed(1)} ${satC}% ${lightC}%))`;
  };
  const imageFor = (isTech, subject, idx) => {
    const visual = isTech ? techVisuals[subject] : companyVisuals[subject];
    const fallbackPool = isTech ? fallbackCovers.slice(0, 3) : fallbackCovers.slice(3);
    return {
      primary: visual || fallbackPool[idx % fallbackPool.length],
      secondary: fallbackPool[(idx + 1) % fallbackPool.length],
      fallback: fallbackPool[idx % fallbackPool.length]
    };
  };
  const readMinutes = (summary, long) => {
    const words = `${summary} ${long.join(" ")}`.trim().split(/\s+/).filter(Boolean).length;
    return Math.max(3, Math.ceil(words / 220));
  };

  function getFirstMonday20YearsAgo() {
    const now = new Date();
    const start = new Date(now);
    start.setFullYear(now.getFullYear() - 20);
    start.setHours(0, 0, 0, 0);
    start.setDate(start.getDate() + ((1 - start.getDay() + 7) % 7));
    return start;
  }

  function buildWeeklyDates() {
    const start = getFirstMonday20YearsAgo();
    const end = new Date();
    end.setHours(0, 0, 0, 0);
    const out = [];
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 7)) out.push(new Date(d));
    return out.reverse();
  }

  function longRead(mainType, subject, angle, year, ticker) {
    const tickerLine = ticker ? ` Public market readers often track this company under ticker ${ticker}.` : "";
    return [
      `The history of ${subject} is a useful lens for understanding how major shifts move from niche ideas into mainstream infrastructure. Before ${year}, many teams treated this space as optional experimentation; after sustained proof points, it became a board-level discussion in product, finance, and operations. That transition did not happen overnight. It required a convergence of better tooling, lower cost barriers, stronger developer ecosystems, and clear customer demand. In practical terms, this means ${subject} grew because it solved real pain, not because it was fashionable.`,
      `A deeper look at adoption patterns shows that the earliest wins often came from narrow, high-friction use cases where existing systems were too slow, too rigid, or too expensive. Once those early results became measurable, organizations expanded investment and connected ${subject} to broader transformation programs. This ${angle} perspective is especially relevant today because market narratives are noisy. Teams that separate durable value from temporary hype consistently outperform: they focus on measurable cycle-time reductions, reliability improvements, and better decision quality rather than vanity metrics.`,
      `From a systems-design perspective, the strongest implementations of ${subject} are never isolated features. They are integrated capabilities supported by governance, skill development, workflow redesign, and clear ownership. Successful organizations create feedback loops between strategy, engineering, and customer outcomes so that each iteration improves the next. Over several years, this compounding effect becomes a strategic moat. Competitors can copy features, but they struggle to copy the institutional learning speed that emerges when ${subject} is embedded correctly across teams.`,
      `There is also an economic dimension that often gets missed in short articles. ${subject} changes cost structures and margin profiles by shifting where effort is concentrated: less time spent on repetitive coordination, more time on high-leverage problem-solving. For leadership teams, this affects hiring plans, partner strategy, and long-term capital allocation. For practitioners, it changes daily work quality by reducing friction and improving clarity. The result is not only operational efficiency, but a higher ceiling for innovation inside existing constraints.`,
      `At a social level, ${subject} can expand access by lowering technical and financial barriers for smaller teams, emerging markets, and first-time builders. That matters because innovation quality improves when participation broadens. At the same time, responsible adoption requires guardrails around security, reliability, and ethics. Mature teams acknowledge both sides: they move quickly where value is proven and deliberately where risk is material. This balance is one of the defining capabilities that separates resilient organizations from those that chase trends without building durable foundations.`,
      `Looking forward, the practical question is not whether ${subject} will matter, but where it will matter most first. A useful framework is to score opportunities across three axes: near-term business impact, implementation complexity, and long-term strategic leverage. When all three align, ${subject} should move from pilot to core roadmap. For readers building or investing in this area, the next 3-5 years will reward disciplined execution far more than abstract prediction. ${tickerLine}`
    ];
  }

  function buildAllPosts() {
    const dates = buildWeeklyDates();
    return dates.map((dateObj, i) => {
      const isTech = i % 2 === 0;
      const angle = angles[i % angles.length];
      const entity = isTech ? techTopics[i % techTopics.length] : companies[i % companies.length];
      const subject = entity.name;
      const mainType = isTech ? "Technology" : "Company";
      const topic = entity.category;
      const summary = `${subject} continues reshaping industries with measurable impact on productivity, economics, and global access.`;
      const long = longRead(mainType, subject, angle, dateObj.getFullYear(), entity.ticker || null);
      return {
        id: `post-${i + 1}`,
        slug: `${toIsoDate(dateObj)}-${slug(subject)}-${i + 1}`,
        mainType,
        category: topic,
        topic: subject,
        title: `${subject}: ${angle.charAt(0).toUpperCase()}${angle.slice(1)}`,
        dateObj,
        dateIso: toIsoDate(dateObj),
        dateText: fmtDate(dateObj),
        ticker: entity.ticker || null,
        summary,
        long,
        readMinutes: readMinutes(summary, long),
        coverSet: imageFor(isTech, subject, i),
        cardGradient: gradientFor(`${subject}-${topic}-${i + 1}`),
        detailRef: entity.ref,
        imageRef: "https://commons.wikimedia.org/"
      };
    });
  }

  window.BlogData = { buildAllPosts };
})();
