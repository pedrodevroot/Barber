import img1 from "../images/IMG_8654.jpg";
import img2 from "../images/IMG_8655.jpg";
import img3 from "../images/IMG_8656.jpg";
import img4 from "../images/IMG_8657.jpg";
import img5 from "../images/IMG_8658.jpg";
import img6 from "../images/IMG_8659.jpg";

export interface GalleryItem {
  src: string;
  alt: string;
  title: string;
}

export const galleryItems: GalleryItem[] = [
  { src: img1, alt: "Corte degradê com desenho personalizado", title: "Degradê com desenho" },
  { src: img2, alt: "Mid fade com acabamento clássico", title: "Mid fade clássico" },
  { src: img3, alt: "Corte alto com platinado", title: "Platinado militar" },
  { src: img4, alt: "Trabalho Studio Barber 33", title: "Corte personalizado" },
  { src: img5, alt: "Trabalho Studio Barber 33", title: "Estilo moderno" },
  { src: img6, alt: "Trabalho Studio Barber 33", title: "Acabamento premium" },
];
