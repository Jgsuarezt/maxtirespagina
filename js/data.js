/**
 * Datos reales de marcas, servicios, inventario visible en fotos y galería
 * de MAX'S TIRES. Copy directo en español, sin tono corporativo.
 */
window.MAXS_DATA = {
  brands: [
    { name: "MAXXIS", role: "Alto agarre y carretera" },
    { name: "CONTINENTAL", role: "Frenado y precisión" },
    { name: "GENERAL TIRE", role: "Camioneta y 4x4" },
    { name: "BARUM", role: "Larga duración" },
    { name: "TRIANGLE", role: "Buen rendimiento diario" },
    { name: "MAZZINI", role: "Auto, SUV y 4x4" },
    { name: "KAPSEN", role: "Carga y todo terreno" },
    { name: "KINGBOSS", role: "Camioneta reforzada" },
    { name: "ZMAX", role: "Manejo urbano" },
    { name: "JOYROAD", role: "Uso diario" },
    { name: "WANDA TYRE", role: "SUV y ruta mixta" }
  ],

  services: [
    {
      id: "alineacion",
      code: "01",
      title: "Alineación computarizada",
      tag: "DIRECCIÓN",
      desc: "Dejamos tu volante recto y el tren delantero en sus medidas exactas para que tus llantas duren mucho más."
    },
    {
      id: "balanceo",
      code: "02",
      title: "Balanceo de precisión",
      tag: "RODAJE",
      desc: "Quitamos esa vibración molesta en el timón al subir de velocidad y cuidamos los rodamientos de tu vehículo."
    },
    {
      id: "caster-camber",
      code: "03",
      title: "Caster y Camber",
      tag: "GEOMETRÍA",
      desc: "Corregimos la inclinación de las ruedas cuando tu carro jala hacia un costado o come las llantas por los bordes."
    },
    {
      id: "frenos",
      code: "04",
      title: "ABC de frenos",
      tag: "FRENADO",
      desc: "Limpieza, regulación y cambio de pastillas, zapatas y discos para que frenes firme en seco y en lluvia."
    },
    {
      id: "amortiguadores",
      code: "05",
      title: "Amortiguadores y suspensión",
      tag: "SUSPENSIÓN",
      desc: "Revisamos y cambiamos amortiguadores, rótulas, terminales y bujes para eliminar golpes secos en baches."
    },
    {
      id: "mecanica-rapida",
      code: "06",
      title: "Mecánica rápida",
      tag: "TALLER",
      desc: "Mantenimiento puntual y ágil para resolver fallas comunes sin dejar tu vehículo parado días enteros."
    },
    {
      id: "llantas-enllantaje",
      code: "07",
      title: "Llantas y enllantaje",
      tag: "INVENTARIO",
      desc: "Medidas desde Rin 13 hasta Rin 18+ listas en bodega para auto, SUV, camioneta 4x4 y vehículos de trabajo."
    },
    {
      id: "aros-deportivos",
      code: "08",
      title: "Aros deportivos y 4x4",
      tag: "ESTÉTICA",
      desc: "Exhibidor físico con aros de aleación en plata, negro mate y bicolor maquinado, con montaje en el momento."
    }
  ],

  /**
   * Medidas reales identificadas en las fotografías del inventario del local.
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
      use: "Todo terreno / Índice 104/101 S",
      image: "assets/img/llantas-todoterreno-rack.jpg",
      badge: "TODO TERRENO"
    },
    {
      id: "general-grabber-255-70r16",
      brand: "General Tire",
      model: "Grabber A/TX",
      size: "255/70 R16",
      rim: "R16",
      category: "camioneta",
      categoryLabel: "Camioneta A/T",
      use: "Asfalto y tierra / Índice 111 S",
      image: "assets/img/llantas-camioneta-at.jpg",
      badge: "MUY BUSCADA"
    },
    {
      id: "mazzini-giantxplorer-265-75r16",
      brand: "Mazzini",
      model: "GiantXplorer AT",
      size: "LT 265/75 R16",
      rim: "R16",
      category: "camioneta",
      categoryLabel: "Camioneta A/T",
      use: "10 lonas (10PR) / Letras blancas / 123/120 S",
      image: "assets/img/llantas-camioneta-at.jpg",
      badge: "REFORZADA 10PR"
    },
    {
      id: "kapsen-rs23-245-70r16",
      brand: "Kapsen",
      model: "PracticalMax A/T RS23",
      size: "P245/70 R16",
      rim: "R16",
      category: "camioneta",
      categoryLabel: "Camioneta A/T",
      use: "Uso mixto A/T / 111 T XL",
      image: "assets/img/llantas-camioneta-at.jpg",
      badge: "TODO TERRENO"
    },
    {
      id: "kingboss-rf18-255-70r16",
      brand: "Kingboss",
      model: "RF18",
      size: "LT 255/70 R16",
      rim: "R16",
      category: "camioneta",
      categoryLabel: "Camioneta A/T",
      use: "Tracción reforzada / 115/112 Q",
      image: "assets/img/llantas-camioneta-at.jpg",
      badge: "CAMIONETA LT"
    },
    {
      id: "maxxis-mp10-195-60r15",
      brand: "Maxxis",
      model: "Pragmatra MP10",
      size: "195/60 R15",
      rim: "R15",
      category: "auto",
      categoryLabel: "Auto",
      use: "Rodaje silencioso para ciudad y carretera / 88 H",
      image: "assets/img/llantas-maxxis-y-aros.jpg",
      badge: "CONFORT"
    },
    {
      id: "maxxis-victra-195-55r15",
      brand: "Maxxis",
      model: "Victra MA-Z1",
      size: "195/55 R15",
      rim: "R15",
      category: "auto",
      categoryLabel: "Auto",
      use: "Labrado direccional en V para agarre deportivo",
      image: "assets/img/llantas-maxxis-y-aros.jpg",
      badge: "DEPORTIVA"
    },
    {
      id: "triangle-tr928-195-55r15",
      brand: "Triangle",
      model: "TR928",
      size: "195/55 R15",
      rim: "R15",
      category: "auto",
      categoryLabel: "Auto",
      use: "Estable en ciudad y autopista / 85 H",
      image: "assets/img/llantas-triangle-auto.jpg",
      badge: "CARRETERA"
    },
    {
      id: "kapsen-hd918-185-60r15",
      brand: "Kapsen",
      model: "HD918",
      size: "185/60 R15",
      rim: "R15",
      category: "auto",
      categoryLabel: "Auto",
      use: "Bajo ruido en cabina / 84 H",
      image: "assets/img/llantas-kapsen-rin15.jpg",
      badge: "URBANA"
    },
    {
      id: "kapsen-rs01-205-55r16",
      brand: "Kapsen",
      model: "PracticalMax RS01",
      size: "205/55 R16",
      rim: "R16",
      category: "auto",
      categoryLabel: "Auto",
      use: "Sedán y hatchback / 91 V",
      image: "assets/img/llantas-auto-sedan.jpg",
      badge: "SEDÁN"
    },
    {
      id: "zmax-landgema-215-60r16",
      brand: "ZMAX",
      model: "Landgema",
      size: "215/60 R16",
      rim: "R16",
      category: "suv",
      categoryLabel: "SUV",
      use: "Buen agarre en seco y mojado / 95 V",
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
      categoryLabel: "SUV",
      use: "Multipropósito para SUV / 100 T",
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
      categoryLabel: "SUV",
      use: "Carretera H/T / 111 T",
      image: "assets/img/llantas-camioneta-at.jpg",
      badge: "SUV H/T"
    },
    {
      id: "mazzini-giantsaver-235-75r15lt",
      brand: "Mazzini",
      model: "GiantSaver",
      size: "235/75 R15 LT",
      rim: "R15",
      category: "carga",
      categoryLabel: "Carga / Trabajo",
      use: "Trabajo pesado y ruta / 110/107 S",
      image: "assets/img/bodega-llantas-stock.jpg",
      badge: "CARGA LT"
    },
    {
      id: "kapsen-rs01-195r14c",
      brand: "Kapsen",
      model: "PracticalMax RS01",
      size: "195 R14C",
      rim: "R14",
      category: "carga",
      categoryLabel: "Carga / Trabajo",
      use: "Furgoneta y reparto / 106/104 T",
      image: "assets/img/bodega-llantas-stock.jpg",
      badge: "COMERCIAL C"
    },
    {
      id: "kapsen-rs01-195r15c",
      brand: "Kapsen",
      model: "PracticalMax RS01",
      size: "195 R15C",
      rim: "R15",
      category: "carga",
      categoryLabel: "Carga / Trabajo",
      use: "Trabajo diario con carga / 106/104 T",
      image: "assets/img/llantas-auto-sedan.jpg",
      badge: "COMERCIAL C"
    },
    {
      id: "joyroad-rx328-175-70r14",
      brand: "Joyroad",
      model: "RX 328",
      size: "175/70 R14",
      rim: "R14",
      category: "auto",
      categoryLabel: "Auto",
      use: "Económica y rendidora / 84 T",
      image: "assets/img/llantas-triangle-auto.jpg",
      badge: "ECONÓMICA"
    },
    {
      id: "kapsen-hd918-185-70r13",
      brand: "Kapsen",
      model: "HD918 Summer HP",
      size: "185/70 R13",
      rim: "R13",
      category: "auto",
      categoryLabel: "Auto",
      use: "Compactos / 86 T",
      image: "assets/img/llantas-rin13-rin14.jpg",
      badge: "RIN 13"
    }
  ],

  rimStyles: [
    {
      code: "01",
      title: "Deportivos de 5 y 6 brazos",
      desc: "Acabado plata brillante, centros cóncavos y pestaña profunda para sedanes y hatchbacks.",
      specs: "RINES 14 / 15 / 16 / 17"
    },
    {
      code: "02",
      title: "Bicolor maquinado y negro",
      desc: "Cortes geométricos de alto contraste que cambian por completo la presencia de tu vehículo.",
      specs: "VARIAS APERNADURAS"
    },
    {
      code: "03",
      title: "Línea 4x4 y camioneta",
      desc: "Diseños robustos en negro mate con detalle perimetral para camionetas y SUV de trabajo o aventura.",
      specs: "CALCE Y DESPLAZAMIENTO VERIFICADO"
    }
  ],

  gallery: [
    {
      src: "assets/img/fachada-maxs-tires.jpg",
      category: "local",
      title: "Fachada principal MAX'S TIRES",
      caption: "Área de atención para alineación, balanceo, caster, camber, ABC de frenos, amortiguadores y mecánica rápida."
    },
    {
      src: "assets/img/exhibidor-aros-led.jpg",
      category: "aros",
      title: "Exhibidor iluminado de aros",
      caption: "Más de 20 diseños deportivos, clásicos, bicolor y 4x4 listos para probar y montar."
    },
    {
      src: "assets/img/aros-deportivos-exhibicion.jpg",
      category: "aros",
      title: "Aros de aleación y labio profundo",
      caption: "Modelos en plata, negro brillante, bicolor maquinado y estilos cóncavos en exhibición."
    },
    {
      src: "assets/img/aros-y-llantas-kapsen.jpg",
      category: "aros",
      title: "Aros 4x4 y llantas Kapsen",
      caption: "Combina tus aros nuevos con llantas A/T o de carretera con montaje y balanceo al momento."
    },
    {
      src: "assets/img/llantas-todoterreno-rack.jpg",
      category: "llantas",
      title: "Línea todo terreno en rack",
      caption: "General Tire Grabber A/TX LT 235/75 R15 junto al inventario organizado por medida."
    },
    {
      src: "assets/img/llantas-camioneta-at.jpg",
      category: "llantas",
      title: "Inventario para camioneta y 4x4",
      caption: "General Tire, Mazzini GiantXplorer AT, Kapsen RS23 y Kingboss RF18 en medidas R15 y R16."
    },
    {
      src: "assets/img/llantas-maxxis-y-aros.jpg",
      category: "llantas",
      title: "Maxxis Pragmatra y Victra",
      caption: "Llantas de turismo y perfil deportivo con gran agarre en seco y mojado."
    },
    {
      src: "assets/img/bodega-llantas-stock.jpg",
      category: "local",
      title: "Bodega interna de llantas",
      caption: "Disponibilidad inmediata en líneas de auto, SUV y carga comercial."
    },
    {
      src: "assets/img/taller-y-llantas-suv.jpg",
      category: "local",
      title: "Zona de servicio y SUV",
      caption: "Área equipada con herramientas hidráulicas y stock directo de Wanda Tyre y Triangle."
    }
  ]
};
