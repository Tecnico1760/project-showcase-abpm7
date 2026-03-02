// stores/products.js
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import axios from 'axios'

// ─── Base de datos de productos (simula API externa) ────────────────────────
const PRODUCTS_DATA = [
  // CAJAS ACÚSTICAS
  {
    id: 1, category: 'Cajas Acústicas', brand: 'Bowers & Wilkins',
    name: '802 D4 Floor Standing', model: '802 D4',
    price: 22500, stock: 3,
    description: 'Altavoz de suelo con tweeter de diamante de 1", cabeza turret de fibra de carbono y bass reflex doble.',
    specs: { potencia: '500W', impedancia: '8Ω', respuesta: '15Hz–28kHz', sensibilidad: '90dB' },
    image: 'https://audioconnection.com.au/cdn/shop/files/bowers-wilkins-802d4-front_c36866b6-53bf-41f1-be20-afc38d22675a.jpg?v=1771045226&width=800',
    origin: 'Reino Unido', year: 2023
  },
  {
    id: 2, category: 'Cajas Acústicas', brand: 'Sonus Faber',
    name: 'Olympica Nova III', model: 'OLY-NOVA-III',
    price: 14800, stock: 2,
    description: 'Altavoz de suelo italiano con carcasa de madera y cuero, tweeter DAD de seda.',
    specs: { potencia: '300W', impedancia: '4Ω', respuesta: '33Hz–35kHz', sensibilidad: '89dB' },
    image: 'https://stereoplus.lv/wp-content/uploads/2021/09/olympica-nova-ii-finishes-walnut-1240x1260.jpeg',
  
    origin: 'Italia', year: 2022
  },
  {
    id: 3, category: 'Cajas Acústicas', brand: 'KEF',
    name: 'Reference 5 Meta', model: 'REF5META',
    price: 19900, stock: 4,
    description: 'Altavoz de suelo con driver Uni-Q de 12ª generación y tecnología Metamaterial Absorption.',
    specs: { potencia: '400W', impedancia: '4Ω', respuesta: '30Hz–35kHz', sensibilidad: '90dB' },
    image: 'https://hifiplus.com/wp-content/uploads/2022/12/REFERENCE_5_Meta_perspective_front_in_pair_grille_off_satin_walnut_silver.jpg',
    origin: 'Reino Unido', year: 2023
  },
  {
    id: 4, category: 'Cajas Acústicas', brand: 'Focal',
    name: 'Sopra N°3', model: 'SOPRA-3',
    price: 17600, stock: 1,
    description: 'Altavoz de suelo con tweeter de berilio puro y cono W de fibra de vidrio y espuma.',
    specs: { potencia: '350W', impedancia: '8Ω', respuesta: '28Hz–40kHz', sensibilidad: '92dB' },
    image: 'https://images.hifiplus.com/wp-content/uploads/2021/06/SopraN3_ImperialRed_Couple.jpg',
    origin: 'Francia', year: 2022
  },
  {
    id: 5, category: 'Cajas Acústicas', brand: 'Dynaudio',
    name: 'Confidence 30', model: 'CONF-30',
    price: 11200, stock: 5,
    description: 'Altavoz bookshelf de alta gama con driver MSP de 18cm y tweeter Esotar3.',
    specs: { potencia: '200W', impedancia: '4Ω', respuesta: '37Hz–25kHz', sensibilidad: '86dB' },
    image: 'https://dynaudio.com/hs-fs/hubfs/Home%20Audio/Confidence/Images/Homepage/Dynaudio%20Confidence%2030%20-%20Blonde%20Wood%2003.jpg?width=3128&height=2085&name=Dynaudio%20Confidence%2030%20-%20Blonde%20Wood%2003.jpg',
    origin: 'Dinamarca', year: 2023
  },

  // AMPLIFICADORES
  {
    id: 6, category: 'Amplificadores', brand: 'McIntosh',
    name: 'MA9000 Integrated', model: 'MA9000',
    price: 13500, stock: 2,
    description: 'Amplificador integrado de 300W x2, con tecnología Autoformer y control de brillo.',
    specs: { potencia: '300W x2', thd: '0.005%', snr: '100dB', entradas: '7' },
    image: 'https://www.hifinews.com/images/styles/600_wide/public/918mac.promo_.jpg',
    origin: 'EE.UU.', year: 2022
  },
  {
    id: 7, category: 'Amplificadores', brand: 'Mark Levinson',
    name: 'No 5805', model: 'ML-5805',
    price: 9800, stock: 3,
    description: 'Amplificador integrado reference con DAC integrado y streaming Roon Ready.',
    specs: { potencia: '200W x2', thd: '0.003%', snr: '118dB', entradas: '9' },
    image: 'https://cdn.mos.cms.futurecdn.net/MmRoEjycwRhqaLNJEsoxzc-1920-80.jpg.webp',
    origin: 'EE.UU.', year: 2023
  },
  {
    id: 8, category: 'Amplificadores', brand: 'Naim',
    name: 'Nait XS 3', model: 'NAIT-XS3',
    price: 3200, stock: 6,
    description: 'Amplificador integrado británico con 70W x2, MM phono stage y headphone output.',
    specs: { potencia: '70W x2', thd: '0.009%', snr: '97dB', entradas: '5' },
    image: 'https://images.hifiplus.com/wp-content/uploads/2021/06/NAIT_XS_3_3Qrt-1.jpg',
    origin: 'Reino Unido', year: 2022
  },
  {
    id: 9, category: 'Amplificadores', brand: 'Luxman',
    name: 'L-509Z', model: 'L-509Z',
    price: 11000, stock: 2,
    description: 'Amplificador integrado japonés de lujo, 120W x2, con ODNF-4.0 y LECUA vol.',
    specs: { potencia: '120W x2', thd: '0.007%', snr: '112dB', entradas: '6' },
    image: 'https://cdn.mos.cms.futurecdn.net/r9Ds77N4ngZoMh7VUEhHEf-533-80.jpg.webp',
    origin: 'Japón', year: 2023
  },
  {
    id: 10, category: 'Amplificadores', brand: 'Pass Labs',
    name: 'INT-250', model: 'INT-250',
    price: 16500, stock: 1,
    description: 'Amplificador integrado de 250W x2 en Class A/B, diseño Nelson Pass.',
    specs: { potencia: '250W x2', thd: '0.01%', snr: '110dB', entradas: '4' },
    image: 'https://images.theabsolutesound.com/wp-content/uploads/2020/11/pass_labs_int-250.png',
    origin: 'EE.UU.', year: 2022
  },

  // TORNAMESAS
  {
    id: 11, category: 'Tornamesas', brand: 'Technics',
    name: 'SL-1200G Grand Class', model: 'SL-1200G',
    price: 4200, stock: 4,
    description: 'Tornamesa de tracción directa de referencia con motor coreless de doble rotor.',
    specs: { traccion: 'Directa', wow_flutter: '0.015%', snr: '92dB', velocidades: '33/45/78 rpm' },
    image: 'https://images.hifiplus.com/wp-content/uploads/2021/06/3_SL-1200G.jpg',
    origin: 'Japón', year: 2023
  },
  {
    id: 12, category: 'Tornamesas', brand: 'Rega',
    name: 'Planar 10', model: 'PLANAR-10',
    price: 5800, stock: 3,
    description: 'Tornamesa de tracción por correa con plato de cerámicas Tancast 8 y brazo RB3000.',
    specs: { traccion: 'Correa', wow_flutter: '<0.01%', snr: '80dB', velocidades: '33/45 rpm' },
    image: 'https://cdn.mos.cms.futurecdn.net/QeUWRSj3o2eXjugNJpZ3Wd-1920-80.jpg.webp',
    origin: 'Reino Unido', year: 2022
  },
  {
    id: 13, category: 'Tornamesas', brand: 'Clearaudio',
    name: 'Concept MC', model: 'CONCEPT-MC',
    price: 3100, stock: 5,
    description: 'Tornamesa alemana de tracción por correa con cápsula MC de alto rendimiento.',
    specs: { traccion: 'Correa', wow_flutter: '0.02%', snr: '85dB', velocidades: '33/45 rpm' },
    image: 'https://cdn.mos.cms.futurecdn.net/ph8mGDdrNZAfLJ3UH4f66L.jpg.webp',
    origin: 'Alemania', year: 2023
  },
  {
    id: 14, category: 'Tornamesas', brand: 'Pro-Ject',
    name: 'Debut Carbon EVO', model: 'DC-EVO',
    price: 650, stock: 8,
    description: 'Tornamesa de correa con brazo de carbono 8.6" y plato de MDF grueso.',
    specs: { traccion: 'Correa', wow_flutter: '0.17%', snr: '68dB', velocidades: '33/45 rpm' },
    image: 'https://cdn.mos.cms.futurecdn.net/recZDrStRsU8iv53cUYVr5-1920-80.jpg.webp',
    origin: 'Austria', year: 2022
  },

  // DAC
  {
    id: 15, category: 'DAC', brand: 'Chord Electronics',
    name: 'DAVE', model: 'DAVE-DAC',
    price: 13200, stock: 2,
    description: 'DAC flagship con tecnología WTA de 1M taps, 768kHz/32bit y DSD256.',
    specs: { resolucion: '32bit/768kHz', dsd: 'DSD256', snr: '135dB', entradas: '6' },
    image: 'https://cdn.mos.cms.futurecdn.net/m5xDmmtTHaDvmab7GjCpWH.jpg.webp',
    origin: 'Reino Unido', year: 2023
  },
  {
    id: 16, category: 'DAC', brand: 'dCS',
    name: 'Bartók APEX', model: 'BARTOK-APEX',
    price: 16800, stock: 1,
    description: 'DAC/streamer con tecnología Ring DAC patentada y actualización APEX.',
    specs: { resolucion: '24bit/384kHz', dsd: 'DSD128', snr: '130dB', entradas: '5' },
    image: 'https://absolutesound.com.sg/wp-content/uploads/2023/02/dcs-bartok-apex-dac-headphone-amplifier-silver-angled-front-view.webp',
    origin: 'Reino Unido', year: 2023
  },
  {
    id: 17, category: 'DAC', brand: 'Topping',
    name: 'D90SE', model: 'D90SE',
    price: 680, stock: 10,
    description: 'DAC de alto rendimiento con chip AKM AK4499EX y NFCA op-amp.',
    specs: { resolucion: '32bit/768kHz', dsd: 'DSD512', snr: '132dB', entradas: '4' },
    image: 'https://www.theabsolutesound.com/wp-content/uploads/2023/01/Topping-D90SE-DAC.jpg',
    origin: 'China', year: 2022
  },
  {
    id: 18, category: 'DAC', brand: 'iFi Audio',
    name: 'Pro iDSD Signature', model: 'PRO-IDSD-SIG',
    price: 2200, stock: 4,
    description: 'DAC/amplificador de casco de referencia con tubos 4x GE 5670 y BurrBrown.',
    specs: { resolucion: '32bit/768kHz', dsd: 'DSD1024', snr: '123dB', entradas: '7' },
    image: 'https://hifilivemagazine.com/wp-content/uploads/2022/03/iFi-audio-Pro-iDSD-Signature_7.jpeg',
    origin: 'Reino Unido', year: 2023
  },

  // CABLES
  {
    id: 19, category: 'Cables', brand: 'Cardas Audio',
    name: 'Clear Beyond XLR 1m', model: 'CLEAR-XLR-1M',
    price: 4800, stock: 6,
    description: 'Cable de interconexión XLR balanceado con conductor de cobre Litz Golden Ratio.',
    specs: { tipo: 'XLR balanceado', longitud: '1m', conductor: 'Cobre puro Litz', blindaje: 'Triple' },
    image: 'https://studioav.co.uk/app/uploads/2025/01/eng_pl_Cardas-Clear-Interconnect-XLR-4678_3-600x400.jpg',
    origin: 'EE.UU.', year: 2022
  },
  {
    id: 20, category: 'Cables', brand: 'Nordost',
    name: 'Valhalla 2 RCA 1m', model: 'VAL2-RCA-1M',
    price: 6200, stock: 3,
    description: 'Cable RCA de referencia con conductores de plata sólida y dieléctrico FEP.',
    specs: { tipo: 'RCA', longitud: '1m', conductor: 'Plata sólida 99.9999%', blindaje: 'Doble' },
    image: 'https://www.theaudiobeat.com/equipment/pics/nordost_valhalla_2.jpg',
    origin: 'Noruega', year: 2023
  },
  {
    id: 21, category: 'Cables', brand: 'AudioQuest',
    name: 'Dragon Speaker Cable', model: 'DRAGON-SPK-2M',
    price: 8400, stock: 2,
    description: 'Cable de altavoz biwire con conductor de plata pura y dieléctrico de aire.',
    specs: { tipo: 'Speaker biwire', longitud: '2m', conductor: 'Plata pura 100%', terminacion: 'Banana gold' },
    image: 'https://www.audiodrom.net/images/Recenze-SE/FRONT-AudioQuest-Dragon-Zero-Bass-Biwire.jpg',
    origin: 'EE.UU.', year: 2023
  },

  // ACCESORIOS / OTROS
  {
    id: 22, category: 'Accesorios', brand: 'Ortofon',
    name: 'MC Anna Diamond', model: 'MC-ANNA-D',
    price: 11500, stock: 2,
    description: 'Cápsula MC de referencia con cantilever de diamante sólido y bobina de plata pura.',
    specs: { tipo: 'Moving Coil', salida: '0.2mV', respuesta: '10Hz–100kHz', aguja: 'Diamante sólido' },
    image: 'https://www.dagogo.com/wp-content/uploads/2021/02/Ortofon-Anna-Diamond-1-1-768x628.jpg',
    origin: 'Dinamarca', year: 2022
  },
  {
    id: 23, category: 'Accesorios', brand: 'Shunyata Research',
    name: 'Omega QR Power Conditioner', model: 'OMEGA-QR',
    price: 7800, stock: 3,
    description: 'Acondicionador de corriente de referencia con tecnología CCI y DTCD.',
    specs: { salidas: '12 IEC', potencia: '2400W', filtraje: 'CCI Gen 3', dimensiones: '3U rack' },
    image: 'https://www.dedicatedaudio.com/cdn/shop/products/ShunyataQRs__80919.jpg?v=1676344229',
    origin: 'EE.UU.', year: 2023
  },
  {
    id: 24, category: 'Accesorios', brand: 'IsoAcoustics',
    name: 'Gaia III Speaker Isolators', model: 'GAIA-III',
    price: 320, stock: 12,
    description: 'Aisladores de pies para altavoces que eliminan resonancias de piso.',
    specs: { carga_max: '45kg/set', material: 'Acero inox + elastómero', rosca: 'M8/M10', set: '4 unidades' },
    image: 'https://www.audioexcellence.ca/cdn/shop/files/gaia-neo-3-900.webp?v=1759006052&width=800',
    origin: 'Canadá', year: 2022
  }
]

export const useProductsStore = defineStore('products', () => {
  const products = ref([])
  const isLoading = ref(false)
  const error = ref(null)

  // Getters
  const categories = computed(() => {
    const cats = [...new Set(products.value.map(p => p.category))]
    return ['Todos', ...cats]
  })

  const brands = computed(() => {
    return [...new Set(products.value.map(p => p.brand))].sort()
  })

  const getByCategory = computed(() => (category) => {
    if (!category || category === 'Todos') return products.value
    return products.value.filter(p => p.category === category)
  })

  const getByBrand = computed(() => (brand) => {
    return products.value.filter(p => p.brand === brand)
  })

  const totalProducts = computed(() => products.value.length)

  // Asignar disponibilidad aleatoria pero persistente
  function assignAvailability(productList) {
    return productList.map(p => ({
      ...p,
      available: Math.random() > 0.25, // 75% disponible
      rating: (3.5 + Math.random() * 1.5).toFixed(1)
    }))
  }

  // Acción principal: cargar productos (simula axios a API)
  async function fetchProducts() {
    isLoading.value = true
    error.value = null
    try {
      // Simula llamada axios a una API REST
      // En producción: const { data } = await axios.get('/api/products')
      await new Promise(r => setTimeout(r, 700))
      products.value = assignAvailability(PRODUCTS_DATA)
    } catch (err) {
      error.value = 'Error al cargar los productos. Inténtalo de nuevo.'
      console.error(err)
    } finally {
      isLoading.value = false
    }
  }

  return {
    products, isLoading, error,
    categories, brands, getByCategory, getByBrand, totalProducts,
    fetchProducts
  }
})
