type Copy = { bg: string; en: string };

export type Hotspot = {
  x: number;
  y: number;
  title: Copy;
  description: Copy;
};

export type Environment = {
  id: string;
  title: Copy;
  description: Copy;
  hotspots: Hotspot[];
};

const wineDisplay = {
  title: { bg: "Витрини за вино", en: "Wine displays" },
  description: {
    bg: "Подредете бутилките по сорт или регион с етикети, видими през стъклената врата.",
    en: "Arrange bottles by grape or region with labels visible through the glass door.",
  },
};

export const environments: Environment[] = [
  {
    id: "supermarket",
    title: { bg: "Супермаркети", en: "Supermarkets" },
    description: {
      bg: "От пресните продукти до студените напитки, всяка стока е на видно място и лесно достъпна.",
      en: "From fresh produce to chilled drinks, keep every item in sight and within easy reach.",
    },
    hotspots: [
      {
        x: 39, y: 54,
        title: { bg: "Хладилни витрини", en: "Refrigerated counters" },
        description: {
          bg: "Представете сирена, деликатеси и готови ястия на щанда за обслужване.",
          en: "Showcase cheeses, deli cuts and prepared dishes at the service counter.",
        },
      },
      {
        x: 65, y: 48,
        title: { bg: "Мултидек витрини", en: "Multideck displays" },
        description: {
          bg: "Подредете охладените продукти на няколко нива за удобно самообслужване.",
          en: "Organise chilled groceries across multiple shelves for self-service shopping.",
        },
      },
      {
        x: 88, y: 52,
        title: { bg: "Хладилници за напитки", en: "Drinks coolers" },
        description: {
          bg: "Покажете целия избор от охладени напитки зад стъклени врати.",
          en: "Present the full range of chilled bottles and cans behind glass doors.",
        },
      },
    ],
  },
  {
    id: "restaurant",
    title: { bg: "Ресторанти", en: "Restaurants" },
    description: {
      bg: "Организирайте кухнята така, че продуктите да са подръка от подготовката до сервирането.",
      en: "Keep ingredients close to hand from the first prep task to the last plate of service.",
    },
    hotspots: [
      {
        x: 38, y: 49,
        title: { bg: "Професионални фризери", en: "Commercial freezers" },
        description: {
          bg: "Разпределете замразените продукти по вид и по ред на използване в кухнята.",
          en: "Organise frozen stock by ingredient and the order in which the kitchen uses it.",
        },
      },
      {
        x: 61, y: 68,
        title: { bg: "Хладилни маси", en: "Refrigerated prep counters" },
        description: {
          bg: "Комбинирайте работен плот с охладено пространство за съставките непосредствено под него.",
          en: "Combine a prep surface with chilled ingredient storage directly underneath.",
        },
      },
      {
        x: 86, y: 47,
        title: { bg: "Професионални хладилници", en: "Commercial refrigerators" },
        description: {
          bg: "Съхранявайте пресните продукти и заготовките на отделни рафтове близо до работната зона.",
          en: "Store fresh ingredients and prepared items on separate shelves near the prep station.",
        },
      },
    ],
  },
  {
    id: "bar",
    title: { bg: "Барове", en: "Bars" },
    description: {
      bg: "Студени напитки, лед за коктейлите и подбрани вина на една ръка разстояние зад бара.",
      en: "Keep cold drinks, cocktail ice and a selection of wines within reach behind the bar.",
    },
    hotspots: [
      {
        x: 43, y: 67,
        title: { bg: "Бар хладилници", en: "Back bar coolers" },
        description: {
          bg: "Подредете бутилките и кеновете под барплота за бърз достъп при обслужване.",
          en: "Arrange bottles and cans under the bar for quick access during service.",
        },
      },
      {
        x: 65, y: 69,
        title: { bg: "Ледогенератори", en: "Ice makers" },
        description: {
          bg: "Осигурете лед за коктейли и студени напитки до мястото за приготвянето им.",
          en: "Make ice for cocktails and cold drinks next to the mixing station.",
        },
      },
      { x: 88, y: 46, ...wineDisplay },
    ],
  },
  {
    id: "hotel",
    title: { bg: "Хотели", en: "Hotels" },
    description: {
      bg: "Посрещнете гостите с охладени напитки в стаята и селекция от вина за вечерта.",
      en: "Welcome guests with chilled drinks in their room and a selection of wines for the evening.",
    },
    hotspots: [
      {
        x: 53, y: 58,
        title: { bg: "Минибарове", en: "Minibars" },
        description: {
          bg: "Отделете компактно място в хотелската стая за напитки и леки закуски.",
          en: "Give guests a compact space for chilled drinks and snacks in their room.",
        },
      },
      { x: 82, y: 59, ...wineDisplay },
    ],
  },
  {
    id: "pastry",
    title: { bg: "Сладкарници", en: "Patisseries" },
    description: {
      bg: "Покажете цветовете на сладоледа и всеки детайл от украсата на тортите.",
      en: "Show the colours of each ice cream flavour and every detail of your cake decorations.",
    },
    hotspots: [
      {
        x: 32, y: 57,
        title: { bg: "Витрини за сладолед", en: "Ice cream displays" },
        description: {
          bg: "Наредете вкусовете един до друг, за да могат клиентите да избират преди сервиране.",
          en: "Present flavours side by side so customers can choose before you scoop.",
        },
      },
      {
        x: 62, y: 57,
        title: { bg: "Сладкарски витрини", en: "Cake displays" },
        description: {
          bg: "Представете торти, пасти и индивидуални десерти на охладен щанд със стъклена витрина.",
          en: "Showcase cakes, pastries and individual desserts in a chilled glass counter.",
        },
      },
      {
        x: 90, y: 43,
        title: { bg: "Вертикални витрини", en: "Upright displays" },
        description: {
          bg: "Използвайте височината на витрината, за да изложите повече десерти на малка площ.",
          en: "Display more desserts on a small footprint by using vertically stacked shelves.",
        },
      },
    ],
  },
];
