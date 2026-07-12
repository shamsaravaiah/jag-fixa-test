/* Konfetti — prototype data
   Catalog uses the real Glossy Cakes range and product photography (glossycakes.se).
   All items are vegan / lactose-free. Prices are "from" prices in SEK. */

const CDN = "https://cdn.shopify.com/s/files/1/0687/1620/0231/files/";
const img = (f) => CDN + f + "&width=640";

const BAKERY = {
  name: "Glossy Cakes",
  tagline: "Vegan · lactose-free patisserie",
  address: "Kristinebergs Slottsväg 1, 112 14 Stockholm",
  contact: "info@glossycakes.se",
};

const CATEGORIES = [
  { id: "all",       label: "All cakes" },
  { id: "tartor",    label: "Cakes" },
  { id: "foto",      label: "Photo cakes" },
  { id: "cupcakes",  label: "Cupcakes & cake pops" },
  { id: "dessert",   label: "Desserts" },
  { id: "brollop",   label: "Wedding & event" },
];

const CAKES = [
  { id: "c1",  cat: "tartor",   name: "Chokladtårta",            desc: "Three layers of moist chocolate sponge with creamy filling.", price: 550, popular: true,  img: img("00059.jpg?v=1715607451"),  tags: ["Vegan", "Lactose-free"] },
  { id: "c2",  cat: "tartor",   name: "Red Velvet",              desc: "Classic red velvet, fully plant-based.",                      price: 550, popular: true,  img: img("00070.jpg?v=1715634571"),  tags: ["Vegan", "Lactose-free"] },
  { id: "c3",  cat: "tartor",   name: "Jordgubbstårta",          desc: "Swedish strawberry cream cake — light and fruity.",           price: 585, popular: true,  img: img("00062.jpg?v=1715627896"),  tags: ["Vegan", "Nut-free on request"] },
  { id: "c4",  cat: "tartor",   name: "Vaniljtårta",             desc: "Delicate vanilla sponge with airy cream.",                    price: 545, popular: false, img: img("00065.jpg?v=1715628946"),  tags: ["Vegan", "Lactose-free"] },
  { id: "c5",  cat: "tartor",   name: "Prinsesstårta",           desc: "The Swedish icon — green marzipan, cream and sponge.",         price: 555, popular: true,  img: img("00052_ea883ce9-b46c-479f-9c5a-495f14de866d.jpg?v=1715513497"), tags: ["Vegan"] },
  { id: "c6",  cat: "tartor",   name: "Gräddtårta",              desc: "Simple, elegant cream cake for any occasion.",                price: 550, popular: false, img: img("LDSR00052.r1.1.jpg?v=1715252082"), tags: ["Vegan", "Lactose-free"] },
  { id: "c8",  cat: "tartor",   name: "Klassisk Jordgubbstårta", desc: "Traditional square strawberry gateau.",                       price: 585, popular: false, img: img("Square.2.jpg?v=1714210789"), tags: ["Vegan"] },
  { id: "c9",  cat: "tartor",   name: "Strawberry Naked Cake",   desc: "Semi-frosted sponge layered with fresh strawberries.",        price: 550, popular: false, img: img("IMG_6209.jpg?v=1713682898"), tags: ["Vegan"] },
  { id: "c7",  cat: "foto",     name: "Fototårta",               desc: "Your photo, logo or message on an edible print.",              price: 590, popular: true,  img: img("Fototarta.17.png?v=1713970204"), tags: ["Vegan", "Custom print"] },
  { id: "c10", cat: "dessert",  name: "Tiramisu",                desc: "Coffee-soaked layers with plant-based mascarpone.",           price: 79,  popular: false, img: img("Tiramisu.png?v=1760465571"), tags: ["Vegan", "Per portion"] },
  { id: "c14", cat: "dessert",  name: "Chocolate Brownie",       desc: "Rich fudgy brownie squares for sharing.",                     price: 47,  popular: false, img: img("browni3.jpg?v=1714164811"), tags: ["Vegan", "Per piece"] },
  { id: "c11", cat: "cupcakes", name: "Cupcakes",                desc: "Assorted cupcakes — vanilla, chocolate, red velvet.",         price: 49,  popular: false, img: img("artwork_65_b44730e9-2b06-4cca-b3b7-60b1947cec4e.jpg?v=1714061086"), tags: ["Vegan", "Per cupcake"] },
  { id: "c12", cat: "cupcakes", name: "Cake Pops",               desc: "Bite-size chocolate treats.",                                 price: 175, popular: false, img: img("Cakepop1.jpg?v=1714080937"), tags: ["Vegan"] },
  { id: "c13", cat: "brollop",  name: "Two-tier Wedding Cake",   desc: "Custom celebration cake for larger events.",                  price: 4550, popular: false, img: img("wedding.2tier.17.jpg?v=1714733065"), tags: ["Vegan", "Made to order"] },
];

const ADDONS = [
  { id: "a1", name: "Romantisk bouquet", desc: "Seasonal hand-tied bouquet", price: 420, img: img("unnamed_e72cd067-0ae9-43a8-bf25-993293b57088.jpg?v=1737920410") },
  { id: "a3", name: "Love tulips",       desc: "Fresh tulips, wrapped",       price: 390, img: img("unnamed_2.jpg?v=1737920492") },
  { id: "a2", name: "Handwritten card",  desc: "Personal message from the team", price: 49, img: "" },
  { id: "a4", name: "Sparkling candles", desc: "Number candles and sparklers",   price: 39, img: "" },
];

const EMPLOYEES = [
  { id: "e1", name: "Nisha Patel", role: "Product Designer", dept: "Design", day: "18", month: "Jul", in: "in 6 days", type: "Birthday",
    diet: ["Nut allergy"], likes: ["Berry", "Not too sweet"], favCakes: ["c3", "c4"], avatar: "NP" },
  { id: "e2", name: "Erik Lindqvist", role: "Engineering Lead", dept: "Engineering", day: "24", month: "Jul", in: "in 12 days", type: "5-yr Work Anniversary",
    diet: [], likes: ["Chocolate", "Coffee"], favCakes: ["c1", "c10"], avatar: "EL" },
  { id: "e3", name: "Amina Yusuf", role: "Account Executive", dept: "Sales", day: "02", month: "Aug", in: "in 21 days", type: "Birthday",
    diet: [], likes: ["Light", "Vanilla"], favCakes: ["c4", "c6"], avatar: "AY" },
  { id: "e4", name: "Johan Berg", role: "Data Analyst", dept: "Engineering", day: "09", month: "Aug", in: "in 28 days", type: "Birthday",
    diet: [], likes: ["Classic", "Marzipan"], favCakes: ["c5"], avatar: "JB" },
  { id: "e5", name: "Sofia Nyström", role: "HR Partner", dept: "People", day: "15", month: "Aug", in: "in 34 days", type: "3-yr Work Anniversary",
    diet: ["Gluten-free on request"], likes: ["Fruity"], favCakes: ["c3", "c9"], avatar: "SN" },
];

const ORDERS = [
  { id: "KF-2041", emp: "Nisha Patel", company: "Northwind AB", cake: "Jordgubbstårta", occasion: "Birthday", date: "18 Jul", status: "New", total: 634, placed: "Today, 09:14" },
  { id: "KF-2040", emp: "Team — Sales Q2 win", company: "Northwind AB", cake: "Chokladtårta", occasion: "Celebration", date: "12 Jul", status: "In production", total: 550, placed: "Yesterday" },
  { id: "KF-2039", emp: "Erik Lindqvist", company: "Volta Labs", cake: "Prinsesstårta", occasion: "Anniversary", date: "10 Jul", status: "Out for delivery", total: 604, placed: "2 days ago" },
  { id: "KF-2038", emp: "Maya Holm", company: "Volta Labs", cake: "Vaniljtårta", occasion: "Birthday", date: "08 Jul", status: "Delivered", total: 545, placed: "5 days ago" },
];

const INVOICES = [
  { id: "INV-0098", company: "Northwind AB", period: "Jul 2026", orders: 6, amount: 3894, status: "Open", due: "31 Jul 2026" },
  { id: "INV-0097", company: "Volta Labs", period: "Jun 2026", orders: 4, amount: 2210, status: "Paid", due: "30 Jun 2026" },
  { id: "INV-0096", company: "Northwind AB", period: "Jun 2026", orders: 5, amount: 3120, status: "Paid", due: "30 Jun 2026" },
  { id: "INV-0095", company: "Hedvig Studio", period: "Jun 2026", orders: 2, amount: 980, status: "Overdue", due: "30 Jun 2026" },
];

const cakeById = (id) => CAKES.find((c) => c.id === id);
const catLabel = (id) => (CATEGORIES.find((c) => c.id === id) || {}).label || id;
