/**
 * Datos reales de marcas, catálogo observado en stock, servicios y galería
 * de MAX'S TIRES — Rueda Seguro.
 */
window.MAXS_DATA = {
  brands: [
    { name: "MAXXIS", role: "Alto rendimiento y turismo" },
    { name: "CONTINENTAL", role: "Seguridad alemana" },
    { name: "GENERAL TIRE", role: "Todo terreno y SUV" },
    { name: "BARUM", role: "Durabilidad europea" },
    { name: "TRIANGLE", role: "Eficiencia y tracción" },
    { name: "MAZZINI", role: "Auto, SUV y 4x4" },
    { name: "KAPSEN", role: "Resistencia y carga" },
    { name: "KINGBOSS", role: "Camioneta LT" },
    { name: "ZMAX", role: "Confort urbano" },
    { name: "JOYROAD", role: "Uso diario" },
    { name: "WANDA TYRE", role: "SUV y multipropósito" }
  ],

  services: [
    {
      id: "alineacion",
      title: "Alineación Computarizada",
      tag: "Precisión",
      desc: "Calibración exacta de ángulos para un volante firme, mayor estabilidad en carretera y desgaste parejo de tus llantas.",
      icon: "alignment"
    },
    {
      id: "balanceo",
      title: "Balanceo de Precisión",
      tag: "Suavidad",
      desc: "Eliminamos vibraciones en el volante y cuidamos tu suspensión para un manejo silencioso a cualquier velocidad.",
      icon: "balance"
    },
    {
      id: "caster-camber",
      title: "Caster y Camber",
      tag: "Geometría",
      desc: "Ajuste especializado de ángulos de inclinación y avance cuando tu vehículo jala hacia un lado o gasta llantas por los bordes.",
      icon: "geometry"
    },
    {
      id: "frenos",
      title: "ABC de Frenos",
      tag: "Seguridad",
      desc: "Revisión completa, limpieza, regulación y cambio de pastillas, zapatas y discos para una frenada confiable.",
      icon: "brakes"
    },
    {
      id: "amortiguadores",
      title: "Amortiguadores y Suspensión",
      tag: "Estabilidad",
      desc: "Diagnóstico y reemplazo de amortiguadores, rótulas, terminales y bujes para absorber cada bache con control.",
      icon: "suspension"
    },
    {
      id: "mecanica-rapida",
      title: "Mecánica Rápida",
      tag: "Express",
      desc: "Mantenimiento preventivo ágil y confiable para que salgas del taller listo para rodar sin largas esperas.",
      icon: "wrench"
    },
    {
      id: "llantas-enllantaje",
      title: "Venta y Enllantaje",
      tag: "Stock real",
      desc: "Amplio inventario en medidas desde Rin 13 hasta Rin 18+ para auto, SUV, camioneta 4x4 y vehículos de trabajo.",
      icon: "tire"
    },
    {
      id: "aros-deportivos",
      title: "Aros Deportivos y Off-Road",
      tag: "Estilo",
      desc: "Exhibidor iluminado con aros de aleación en acabados negro mate, maquinado, plata y diseños beadlock.",
      icon: "rim"
    }
  ],

  /**
   * Medidas reales identificadas directamente en las fotografías del stock del local.
   * No se inventan precios ni cantidades exactas; cada tarjeta permite cotizar al instante.
   */
  catalog: [
    {
      id: "general-grabber-235-75r15",
      brand: "General Tire",
      model: "Grabber A/TX",
      size: "LT 235/75 R15",
      rim: "R15",
      category: "camioneta",
      categoryLabel: "Camioneta A/T",
      use: "Todo terreno · 104/101 S",
      image: "assets/img/llantas-todoterreno-rack.jpg",
      badge: "Todo Terreno"
    },
    {
      id: "general-grabber-255-70r16",
      brand: "General Tire",
      model: "Grabber A/TX",
      size: "255/70 R16",
      rim: "R16",
      category: "camioneta",
      categoryLabel: "Camioneta A/T",
      use: "Mixto carretera / tierra · 111 S",
      image: "assets/img/llantas-camioneta-at.jpg",
      badge: "Alta Demanda"
    },
    {
      id: "mazzini-giantxplorer-265-75r16",
      brand: "Mazzini",
      model: "GiantXplorer AT",
      size: "LT 265/75 R16",
      rim: "R16",
      category: "camioneta",
      categoryLabel: "Camioneta A/T",
      use: "10PR · 123/120 S · Letras blancas",
      image: "assets/img/llantas-camioneta-at.jpg",
      badge: "Reforzada 10PR"
    },
    {
      id: "kapsen-rs23-245-70r16",
      brand: "Kapsen",
      model: "PracticalMax A/T RS23",
      size: "P245/70 R16",
      rim: "R16",
      category: "camioneta",
      categoryLabel: "Camioneta A/T",
      use: "All-Terrain · 111 T XL",
      image: "assets/img/llantas-camioneta-at.jpg",
      badge: "All-Terrain"
    },
    {
      id: "kingboss-rf18-255-70r16",
      brand: "Kingboss",
      model: "RF18",
      size: "LT 255/70 R16",
      rim: "R16",
      category: "camioneta",
      categoryLabel: "Camioneta A/T",
      use: "Tracción reforzada · 115/112 Q",
      image: "assets/img/llantas-camioneta-at.jpg",
      badge: "Camioneta LT"
    },
    {
      id: "maxxis-mp10-195-60r15",
      brand: "Maxxis",
      model: "Pragmatra MP10",
      size: "195/60 R15",
      rim: "R15",
      category: "auto",
      categoryLabel: "Auto",
      use: "Turismo · Silenciosa · 88 H",
      image: "assets/img/llantas-maxxis-y-aros.jpg",
      badge: "Confort"
    },
    {
      id: "maxxis-victra-195-55r15",
      brand: "Maxxis",
      model: "Victra MA-Z1",
      size: "195/55 R15",
      rim: "R15",
      category: "auto",
      categoryLabel: "Auto",
      use: "Diseño direccional · Deportivo",
      image: "assets/img/llantas-maxxis-y-aros.jpg",
      badge: "Deportiva"
    },
    {
      id: "triangle-tr928-195-55r15",
      brand: "Triangle",
      model: "TR928",
      size: "195/55 R15",
      rim: "R15",
      category: "auto",
      categoryLabel: "Auto",
      use: "Ciudad y autopista · 85 H",
      image: "assets/img/llantas-triangle-auto.jpg",
      badge: "Touring"
    },
    {
      id: "kapsen-hd918-185-60r15",
      brand: "Kapsen",
      model: "HD918",
      size: "185/60 R15",
      rim: "R15",
      category: "auto",
      categoryLabel: "Auto",
      use: "Bajo nivel de ruido · 84 H",
      image: "assets/img/llantas-kapsen-rin15.jpg",
      badge: "Urbana"
    },
    {
      id: "kapsen-rs01-205-55r16",
      brand: "Kapsen",
      model: "PracticalMax RS01",
      size: "205/55 R16",
      rim: "R16",
      category: "auto",
      categoryLabel: "Auto",
      use: "Sedán / Hatchback · 91 V",
      image: "assets/img/llantas-auto-sedan.jpg",
      badge: "Sedán"
    },
    {
      id: "zmax-landgema-215-60r16",
      brand: "ZMAX",
      model: "Landgema",
      size: "215/60 R16",
      rim: "R16",
      category: "suv",
      categoryLabel: "SUV / Crossover",
      use: "Estabilidad en seco y mojado · 95 V",
      image: "assets/img/llantas-auto-sedan.jpg",
      badge: "SUV"
    },
    {
      id: "wanda-235-60r16",
      brand: "Wanda Tyre",
      model: "WR9001",
      size: "235/60 R16",
      rim: "R16",
      category: "suv",
      categoryLabel: "SUV / Crossover",
      use: "Multipropósito SUV · 100 T",
      image: "assets/img/taller-y-llantas-suv.jpg",
      badge: "SUV"
    },
    {
      id: "mazzini-giantsaver-245-70r16",
      brand: "Mazzini",
      model: "GiantSaver",
      size: "245/70 R16",
      rim: "R16",
      category: "suv",
      categoryLabel: "SUV / Crossover",
      use: "Carretera · 111 T",
      image: "assets/img/llantas-camioneta-at.jpg",
      badge: "SUV / H/T"
    },
    {
      id: "mazzini-giantsaver-235-75r15lt",
      brand: "Mazzini",
      model: "GiantSaver",
      size: "235/75 R15 LT",
      rim: "R15",
      category: "carga",
      categoryLabel: "Carga / Comercial",
      use: "Trabajo y ruta · 110/107 S",
      image: "assets/img/bodega-llantas-stock.jpg",
      badge: "Carga LT"
    },
    {
      id: "kapsen-rs01-195r14c",
      brand: "Kapsen",
      model: "PracticalMax RS01",
      size: "195 R14C",
      rim: "R14",
      category: "carga",
      categoryLabel: "Carga / Comercial",
      use: "Furgoneta y carga · 106/104 T",
      image: "assets/img/bodega-llantas-stock.jpg",
      badge: "Comercial C"
    },
    {
      id: "kapsen-rs01-195r15c",
      brand: "Kapsen",
      model: "PracticalMax RS01",
      size: "195 R15C",
      rim: "R15",
      category: "carga",
      categoryLabel: "Carga / Comercial",
      use: "Trabajo pesado · 106/104 T",
      image: "assets/img/llantas-auto-sedan.jpg",
      badge: "Comercial C"
    },
    {
      id: "joyroad-rx328-175-70r14",
      brand: "Joyroad",
      model: "RX 328",
      size: "175/70 R14",
      rim: "R14",
      category: "auto",
      categoryLabel: "Auto",
      use: "Económica y duradera · 84 T",
      image: "assets/img/llantas-triangle-auto.jpg",
      badge: "Económica"
    },
    {
      id: "kapsen-hd918-185-70r13",
      brand: "Kapsen",
      model: "HD918 Summer HP",
      size: "185/70 R13",
      rim: "R13",
      category: "auto",
      categoryLabel: "Auto",
      use: "Compactos · 86 T",
      image: "assets/img/llantas-rin13-rin14.jpg",
      badge: "Rin 13"
    }
  ],

  rimStyles: [
    {
      title: "Deportivos 5 y 6 Brazos",
      desc: "Acabado plata brillante, cóncavos y pestaña profunda para sedanes y hatchbacks.",
      specs: "Rines 14\" · 15\" · 16\" · 17\""
    },
    {
      title: "Bicolor Maquinado / Negro",
      desc: "Cortes geométricos modernos de alto contraste que renuevan por completo la estética del vehículo.",
      specs: "Múltiples apernaduras"
    },
    {
      title: "Off-Road & Camioneta",
      desc: "Diseños agresivos negro mate con detalles tipo beadlock para 4x4, SUV y trabajo rudo.",
      specs: "Asesoría de calce y offset"
    }
  ],

  gallery: [
    {
      src: "assets/img/fachada-maxs-tires.jpg",
      category: "local",
      title: "Fachada Principal MAX'S TIRES",
      caption: "Área de atención para alineación, balanceo, caster, camber, ABC de frenos, amortiguadores y mecánica rápida."
    },
    {
      src: "assets/img/exhibidor-aros-led.jpg",
      category: "aros",
      title: "Exhibidor Iluminado de Aros",
      caption: "Más de 20 diseños deportivos, clásicos, bicolor y off-road listos para probar y montar en tu vehículo."
    },
    {
      src: "assets/img/aros-deportivos-exhibicion.jpg",
      category: "aros",
      title: "Aros de Aleación y Deep Dish",
      caption: "Colección de aros plata, negro brillante, maquinado y estilos cóncavos en nuestro showroom."
    },
    {
      src: "assets/img/aros-y-llantas-kapsen.jpg",
      category: "aros",
      title: "Aros Off-Road + Llantas Kapsen",
      caption: "Combina tus nuevos aros con llantas A/T o de carretera con montaje y balanceo en el mismo lugar."
    },
    {
      src: "assets/img/llantas-todoterreno-rack.jpg",
      category: "llantas",
      title: "Línea Todo Terreno y Rack",
      caption: "General Tire Grabber A/TX LT 235/75 R15 junto a nuestro inventario organizado por medida."
    },
    {
      src: "assets/img/llantas-camioneta-at.jpg",
      category: "llantas",
      title: "Stock para Camioneta y 4x4",
      caption: "General Tire, Mazzini GiantXplorer AT, Kapsen RS23 y Kingboss RF18 en medidas R15 y R16."
    },
    {
      src: "assets/img/llantas-maxxis-y-aros.jpg",
      category: "llantas",
      title: "Maxxis Pragmatra y Victra",
      caption: "Llantas de turismo y perfil deportivo con excelente agarre en seco y mojado."
    },
    {
      src: "assets/img/bodega-llantas-stock.jpg",
      category: "local",
      title: "Bodega Interna y Equipos",
      caption: "Stock inmediato en líneas de auto, SUV y carga comercial (Mazzini, Kapsen e Infinity)."
    },
    {
      src: "assets/img/taller-y-llantas-suv.jpg",
      category: "local",
      title: "Zona de Servicio y SUV",
      caption: "Área equipada con herramientas hidráulicas y stock directo de Wanda Tyre y Triangle."
    }
  ]
};
