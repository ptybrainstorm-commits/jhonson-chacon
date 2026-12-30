// Contenido de la web. Para cambiar un texto, un año o un proyecto, edita solo este archivo.
const JOBS = [
  { t: 'Grupo Uno Panamá', g: 'grupouno.png', c: 'Director de Marketing', f: 'Enero 2021 a octubre 2023', l: [
    'Estrategia de comunicación y marketing del grupo y de su portafolio inmobiliario.',
    'Campañas de Meta Ads que trajeron 453 clientes potenciales en un mes, a $1.27 cada uno.',
    'Planes con mensajes distintos para cada segmento y etapa de compra.',
    'Contenido para web, redes, impresos y punto de venta, en coordinación con ventas y proyectos.' ] },
  { t: 'Grupo Pompa', g: 'pompa.png', c: 'Director de Diseño', f: 'Octubre 2021 a septiembre 2022. Empecé como servicio externo y luego pasé a planta.', l: [
    'Dirección del departamento de diseño y de la línea gráfica corporativa.',
    'Desarrollo y custodia de los lineamientos de marca.',
    'Material comercial, campañas y activaciones.',
    'Supervisión de proveedores gráficos y control de calidad de la producción.' ] },
  { t: 'Concejo Provincial de Chiriquí', g: 'concejo.png', c: 'Auditor y Secretario, Gobierno Nacional', f: 'Diciembre 2020 a diciembre 2021', l: [
    'Elaboración, edición y consolidación de actas, informes y comunicaciones oficiales.',
    'Auditoría de procesos y control de cumplimiento documental.',
    'Coordinación de información entre representantes y unidades administrativas.',
    'Manejo de presupuestos y rendición de cuentas.' ] },
  { t: 'ADN Creativo', g: 'adn.png', c: 'Diseñador Gráfico', f: 'Abril 2017 a marzo 2020', l: [
    'Campañas publicitarias y material de marca para toda la cartera de la agencia.',
    'Producción gráfica para medios impresos, digitales y punto de venta.',
    'Trabajo con plazos estrictos y varias cuentas en paralelo.',
    'Coordinación con redacción, cuentas y producción para cuidar el concepto hasta la pieza final.' ] }
];
const OTRAS = [
  ['Grupo 4S', 'Content Manager, Panamá y México'], ['Compass Marketing', 'Gerente de Marketing'],
  ['U-Realtors Coronado', 'Director de Marketing y Logística'], ['Constructora Liz Álvarez', 'Director de Diseño y Mercadeo'],
  ['MGM Asesores de Seguros', 'Gerente Comercial'], ["St. George's Bank", 'Ventas y marketing'],
  ['Truckslogic Consulting', 'Supervisor de logística, Chiriquí y Bocas del Toro'], ['J. Cain & Co.', 'Supervisor de inventario']
];
const SERVS = [
  ['Arte Sano Studio', 'Content manager y creativo'], ['Hauzs', 'Content manager y creativo'], ['Grupo Idea 33', 'Content manager y creativo'],
  ['PTYFreelance', 'Content manager y creativo'], ['Istmo Brew Hub', 'Redes sociales, branding y web'], ['Los Mandarinos de Villa Olga', 'Anuncios inmobiliarios y animación']
];
// Cinta de logos: nombre, archivo en img/ y 1 si el logo necesita fondo claro
const LOGOS = [
  [['Grupo Uno Panamá', 'grupouno.png'], ['Grupo Pompa', 'pompa.png'], ['Concejo Provincial de Chiriquí', 'concejo.png', 2], ['ADN Creativo', 'adn.png'], ['Boston International School', 'boston.png', 1], ['Praia Amador', 'praia.png'], ['Arte Sano Studio', 'artesano.png'], ['Istmo Brew Hub', 'istmo.png'], ['Los Mandarinos de Villa Olga', 'mandarinos.png', 1], ['BRAINSTORM', 'brainstorm.png']],
  [['Canal de Panamá', 'canal.png'], ['KPMG', 'kpmg.png', 1], ['BAC Credomatic', 'bac.png'], ['BMW', 'bmw.svg'], ['Cervecería Nacional', 'cn.png'], ['Grupo Rey', 'rey.png', 1], ['Porsche', 'porsche.svg'], ['Isuzu', 'isuzu.svg']]
];

// Los seis rubros de la escena de las etiquetas. d: resumen, l: qué hago, u: herramientas o resultado
const RUBROS = [
  { t: 'Web y SEO', c: '#d6a63a', d: 'Páginas que explican el negocio rápido y llevan a la persona al contacto.', l: ['Sitios corporativos y landing pages', 'Estructura, textos y diseño adaptado a celular', 'SEO en página: títulos, descripciones y palabras clave', 'Formularios y WhatsApp para captar clientes'], u: 'Con Wix, WordPress y Google Analytics.' },
  { t: 'Paid media', c: '#ff0000', d: 'Pauta con un objetivo claro y un costo por resultado que se puede revisar.', l: ['Campañas en Meta Ads y Google Ads', 'Públicos, segmentación y presupuesto', 'Anuncios y textos para cada etapa de compra', 'Seguimiento, ajustes y reporte de resultados'], u: 'En Grupo Uno: 453 clientes potenciales en un mes, a $1.27 cada uno.' },
  { t: 'Diseño gráfico', c: '#bf092f', d: 'La cara de la marca, del logotipo al stand de la feria.', l: ['Branding, logotipos y manuales de marca', 'Flyers, campañas y material impreso', 'Piezas para redes y punto de venta', 'Renders 3D de stands, tiendas y activaciones'], u: 'Con Photoshop, Illustrator, InDesign, Figma, SketchUp y V-Ray.' },
  { t: 'Marketing digital', c: '#d6a63a', d: 'Todos los canales trabajando con el mismo plan y el mismo mensaje.', l: ['Plan mensual con objetivos, calendario e indicadores', 'Contenido para web, redes y anuncios', 'Captación y seguimiento de clientes potenciales', 'Informes claros para la gerencia'], u: 'Con Meta Business, Google Ads, Google Analytics y Excel.' },
  { t: 'Estrategia', c: '#ff0000', d: 'Primero se piensa la jugada, después se mueve la pieza.', l: ['Análisis de la marca, el mercado y la competencia', 'Segmentos, propuesta de valor y mensajes', 'Neuromarketing aplicado a la decisión de compra', 'Plan de 90 días: revelar, demostrar y convertir'], u: 'Con FORESIGHT, mi método de campañas.' },
  { t: 'Social media', c: '#bf092f', d: 'Redes con voz propia, contenido constante y comunidad.', l: ['Manejo de cuentas y calendario de contenido', 'Fotografía, video y reels', 'Diseño de feed, historias y copys', 'Cobertura de eventos en vivo'], u: 'En Praia Amador: de 17K a 47.7K seguidores en unos tres años.' }
];

// Piezas que flotan en la portada: iconos de herramienta y términos. Colores: 0 blanco, 1 rojo, 2 azul marino, 3 torado, 4 azul
const PIEZAS = [ // de cuatro en cuatro: término a la izquierda, término a la derecha, icono a la izquierda, icono a la derecha
  ['Meta Ads', 1], ['Instagram Reels', 4], ['pluma', 0], ['texto', 3],
  ['ROAS', 3], ['TikTok Ads', 2], ['curva', 4], ['seleccion', 0],
  ['Google Ads', 0], ['YouTube Shorts', 3], ['pincel', 2], ['formas', 1],
  ['Alcance', 4], ['Facebook Ads', 1], ['tijeras', 3], ['gotero', 4],
  ['CTR', 2], ['Público similar', 0], ['mesa', 1], ['lupa', 2],
  ['Conversiones', 1], ['CPM', 4], ['degradado', 0], ['directa', 3]];

// Filas de texto que corren en Experiencia
const HAGO = [
  ['Dirección creativa', 'Branding', 'Render 3D', 'Fotografía comercial', 'Diseño web'],
  ['Meta Ads', 'Neuromarketing', 'Video y reels', 'Redes sociales', 'Eventos y activaciones']
];

const TOOLS = [
  { c: 'Diseño', u: 'Branding, campañas, material impreso, editorial y piezas para redes.', l: ['Photoshop', 'Illustrator', 'InDesign', 'Figma'] },
  { c: 'Foto y video', u: 'Fotografía comercial, reels, edición y animación.', l: ['Lightroom', 'Premiere Pro', 'After Effects'] },
  { c: 'Render 3D', u: 'Stands, tiendas, restaurantes y activaciones, del plano a la imagen que aprueba el cliente.', l: ['SketchUp', 'V-Ray', 'AutoCAD'] },
  { c: 'Pauta y datos', u: 'Captación de clientes, segmentación y reportes de costo por resultado.', l: ['Meta Business', 'Google Ads', 'Google Analytics'] },
  { c: 'Web', u: 'Sitios y landing pages.', l: ['WordPress', 'Wix'] },
  { c: 'Gestión e IA', u: 'Presupuestos, presentaciones, informes y producción asistida con inteligencia artificial.', l: ['Excel', 'PowerPoint', 'Word', 'Keynote', 'IA'] }
];

const B = 'https://www.behance.net/gallery/';
const PROY = [
  { k: 'Dirección creativa', c: '#bf092f', t: 'Ancestra', s: 'Dirección creativa y anuncios para una marca de skincare', u: B + '257527293/ANCESTRA-Creative-Direction-Paid-Media-Ads', i: ['ancestra-01', 'ancestra-02', 'ancestra-03', 'ancestra-04'] },
  { k: 'Propuestas', c: '#132440', t: 'Beer truck Cerveza Modelo', s: 'Propuesta de BRAINSTORM para el pitch de la marca', u: B + '152663127/BEER-TRUCK-CERVEZA-MODELO', i: ['modelo-01'] },
  { k: 'Branding', c: '#ff0000', t: 'La Alcahueta', s: 'Manual de marca para un restaurante de comida latina', u: B + '162661107/LA-ALCAHUETA-BRAND-MANAGER-MANUAL', i: ['alcahueta-01'] },
  { k: 'Render 3D', c: '#16476a', t: 'Stand Feria del bebé', s: 'Stand para Philips Avent, Munchkin y Safety 1st', u: B + '161045513/Stand-Feria-del-beb', i: ['bebe-01'] },
  { k: 'Marketing digital', c: '#bf092f', t: 'Body Building Latinoamérica', s: 'Propuesta de marketing digital', u: B + '167176107/BODY-BUILDING-LATINOAMERICA-PROPUESTA-DE-MKT-DIGITAL', i: ['bodyb-01'] },
  { k: 'Render 3D', c: '#132440', t: 'Stands corporativos', s: 'Stand modular para Pintuco', u: B + '249801003/RENDER-3D-STANDS-CORPORATIVOS-DISENO-3D', i: ['stands-01', 'stands-05', 'stands-08'], cov: 1 },
  { k: 'Diseño gráfico', c: '#ff0000', t: 'Flyers mundialistas', s: 'Campaña del Mundial para Praia Amador', u: B + '251457709/FLYER-MUNDIALISTAS-DISENO-GRAFICO', i: ['mundialistas-03', 'mundialistas-cover', 'mundialistas-01'] },
  { k: 'Render 3D', c: '#16476a', t: 'Joyería moderna', s: 'Local comercial: vitrinas, iluminación y mobiliario', u: B + '244519417/RENDER-3D-PERSONALIZADO-PARA-UNA-JOYERIA-MODERNA', i: ['joyeria-01', 'joyeria-cover', 'joyeria-03', 'joyeria-10'], cov: 1 },
  { k: 'Redes sociales', c: '#bf092f', t: 'Istmo Brew Hub y más', s: 'Posts, afiches y web para distintas marcas', u: B + '202974631/FLYER-ISTMO-BREW-HUB-DISENO-GRAFICO-MKT-DIGITAL', i: ['rrss-03', 'istmoweb', 'mandarinos', 'rrss-01', 'rrss-02', 'rrss-04', 'rrss-07', 'rrss-08'] },
  { k: 'Render 3D', c: '#132440', t: 'Experiencias BAC', s: 'Activaciones interactivas para BAC Panamá', u: B + '239424825/RENDERS-EXPERIENCIAS-INTERACTIVAS-BAC-PANAMA', i: ['bac-07', 'bac-cover', 'bac-01', 'bac-03', 'bac-08'] },
  { k: 'Diseño gráfico', c: '#ff0000', t: 'Flyer gastronómico', s: 'Publicidad de producto para Praia Amador', u: B + '228307223/FLYER-GASTRONOMICO-DISENO-GRAFICO-PUBLICIDAD', i: ['gastro-04', 'gastro-02', 'gastro-01', 'gastro-03'] },
  { k: 'Render 3D', c: '#16476a', t: 'Restaurante La Zotea', s: 'Terraza y salón, ambientación completa', u: B + '239425019/RENDER-RESTAURANTE-LAZOTEA-RENDERIZACION', i: ['lazotea-08', 'lazotea-cover', 'lazotea-02', 'lazotea-03', 'lazotea-05'], cov: 1 },
  { k: 'Render 3D', c: '#132440', t: 'Boutique unisex', s: 'Tienda de ropa: distribución y exhibición', u: B + '244519235/PROYECTO-RENDER-DE-TIENDA-DE-ROPA-BOUTIQUE-UNISEX', i: ['boutique-01', 'boutique-cover', 'boutique-02', 'boutique-03'], cov: 1 },
  { k: 'Diseño gráfico', c: '#ff0000', t: 'Día del Padre', s: 'Boston School y Praia Amador', u: B + '228793669/HAPPY-FATHERS-DAY-FLYER-RRSS', i: ['fathers-cover', 'fathers-02', 'fathers-01'] },
];

const BEH = [
  ['Stand Motor Show, MG e Isuzu', '152660605/STAND-MOTOR-SHOW-MG-ISUZU'],
  ['Stand navideño Porsche', '161044941/Stand-Navideno-PORSCHE'], ['Evento Budweiser, Super Bowl', '161045377/Superbowl-53-Render-Evento-Budweiser'],
  ['Corona Sunset Music', '161045709/Render-Corona-Sunset-Music'], ['Exhibidor Trojan', '161044395/Proyecto-Exhibidor-Trojan'],
  ['Stand GAC Motors', '157411245/PROPUESTA-STAND-3D-GAC-MOTORS-PANAMA'], ['Panamá Coffee Club, stand 3D', '259108335/PANAMA-COFFEE-CLUB-RENDER-EXPERIENCIA-STAND-3D'],
  ['Praia Los Santos, Feria de Azuero', '259108231/PRAIA-LOS-SANTOS-FERIA-DE-AZUERO-DISENO-3D-RENDER'], ['Branding Istmo Brew Hub', '197493145/PROYECTO-DE-BRANDING-ISTMO-BREW-HUB-PANAMA-BRAND'],
  ['Branding Steinbock Panamá', '157410817/PROYECTO-STEINBOCK-PANAMA-OFFICIAL-BRANDING-2022'], ['Branding White Pig', '185363801/Branding-White-PIG-Diseno-grafico'],
  ['Campaña Meta, Grupo Uno Panamá', '175385271/Campana-Meta-Grupo-Uno-Panama'],
  ['Campaña «Yo soy», Grupo Uno', '174190731/Social-Media-Grupo-Uno-Panama-Campana-YO-SOY'], ['Campaña de verano Praia Amador', '188554499/CAMPANA-DE-VERANO-PRAIA-AMADOR-FOTOS-DISENO'],
  ['Fotografía comercial', '160743633/Fotografia-Comercial']
];
