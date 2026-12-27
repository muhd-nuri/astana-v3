import type { StaticImageData } from "next/image"

import wanjo from "@/public/images/customers/wanjo.webp"
import hannan from "@/public/images/customers/hannan.webp"
import dulang from "@/public/images/customers/dulang.webp"
import frenz from "@/public/images/customers/frenz.webp"
import dafc from "@/public/images/customers/dafc.webp"
import dherbs from "@/public/images/customers/dherbs.webp"
import sora from "@/public/images/customers/sora.webp"
import pattu from "@/public/images/customers/pattu.webp"
import aniSup from "@/public/images/customers/ani-sup.webp"
import kawPi from "@/public/images/customers/kaw-pi.webp"
import artGallery from "@/public/images/customers/art-gallery.webp"
import jbr from "@/public/images/customers/jbr.webp"
import mateema from "@/public/images/customers/mateema.webp"
import elrah from "@/public/images/customers/elrah.webp"
import kmc from "@/public/images/customers/kmc.webp"
import saukass from "@/public/images/customers/saukass.webp"
import marisa from "@/public/images/customers/marisa.webp"
import legacy from "@/public/images/customers/legacy.webp"
import puncakGayo from "@/public/images/customers/puncak-gayo.webp"
import spakita from "@/public/images/customers/spakita.webp"
import pmb from "@/public/images/customers/pmb.webp"
import aminuddinBaki from "@/public/images/customers/aminuddin-baki.webp"
import koperasiYik from "@/public/images/customers/koperasi-yik.webp"

export type Customer = { name: string; logo: StaticImageData; width: number }

/**
 * Customers named in the MCBIZ Catalog 2026, page "10,000+ stores".
 * `width` is the size each logo is shown at, so wide and tall marks look equally large.
 */
export const customers: Customer[][] = [
  [
    { name: "Wanjo", logo: wanjo, width: 150 },
    { name: "Hannan Medispa", logo: hannan, width: 109 },
    { name: "Dulang Seafood", logo: dulang, width: 113 },
    { name: "Frenz Pet Zone & Spa", logo: frenz, width: 93 },
    { name: "D’Apple Fried Chicken", logo: dafc, width: 92 },
    { name: "D’Herbs Terlajak Laris", logo: dherbs, width: 84 },
    { name: "Sora Cafe & Dessert", logo: sora, width: 150 },
    { name: "Pattu Vastram", logo: pattu, width: 83 },
    { name: "Ani Sup Utara", logo: aniSup, width: 150 },
    { name: "Kaw-Pi", logo: kawPi, width: 93 },
    {
      name: "Balai Seni Negara, National Art Gallery",
      logo: artGallery,
      width: 93,
    },
  ],
  [
    { name: "JBR Bundle", logo: jbr, width: 113 },
    { name: "Mateema Ikan Bakar", logo: mateema, width: 143 },
    { name: "Elrah Exclusive", logo: elrah, width: 119 },
    { name: "Ketam Merah Cabin", logo: kmc, width: 105 },
    { name: "Saukass", logo: saukass, width: 96 },
    { name: "Marisa Yong Taufu Sup", logo: marisa, width: 137 },
    { name: "The Legacy Barbershop", logo: legacy, width: 93 },
    { name: "Puncak Gayo Arabica Coffee", logo: puncakGayo, width: 93 },
    { name: "Spakita Refleksologi", logo: spakita, width: 123 },
    { name: "PMB", logo: pmb, width: 127 },
    { name: "Institut Aminuddin Baki", logo: aminuddinBaki, width: 93 },
    {
      name: "Koperasi Yayasan Islam Kelantan Berhad",
      logo: koperasiYik,
      width: 94,
    },
  ],
]
