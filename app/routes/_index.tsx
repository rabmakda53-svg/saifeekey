import { useState } from "react";
import {
  IconArrowDown,
  IconArrowRight,
  IconBike,
  IconBrandWhatsapp,
  IconCar,
  IconChevronLeft,
  IconChevronRight,
  IconClock,
  IconCopy,
  IconCreditCard,
  IconDeviceMobile,
  IconDeviceRemote,
  IconKey,
  IconMapPin,
  IconPhone,
  IconSettings,
  IconShieldCheck,
  IconSparkles,
  IconTool,
  IconX,
} from "@tabler/icons-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

const shopAddress =
  "SAIFEE KEY, 3QQF+M4C, Sanghediya Bazar Rd, near Vora Masjid, Nava Zapa, Nagarvada, Mahuva, Gujarat 364290, India.";
const shopCoordinates = "21.089204,71.7728525";
const shopMapsUrl = "https://maps.app.goo.gl/CrcYyh7GLcd8cNJL6";
const whatsappUrl = "https://wa.me/919879231862";
const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(shopCoordinates)}`;
const mapUrl = "https://maps.google.com/maps?q=Saifee+tin%2C+3QQF%2BM4C%2C+Sanghediya+Bazar+Rd%2C+Nava+Zapa%2C+Nagarvada%2C+Mahuva%2C+Gujarat+364290&z=15&output=embed";

export function meta() {
  return [
    { title: "SAIFEE KEY | Car & Bike Key Specialist in Mahuva" },
    {
      name: "description",
      content:
        "Car and bike key making, duplicate keys, remote keys, smart keys and key programming at SAIFEE KEY, Mahuva. Call 9879231862.",
    },
  ];
}

const services = [
  {
    icon: IconCar,
    title: "Car Key Making",
    description: "Original and duplicate keys for a wide range of vehicles.",
    image: "https://images.pexels.com/photos/13101559/pexels-photo-13101559.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Modern Mercedes car keys on a dark leather surface",
  },
  {
    icon: IconBike,
    title: "Bike Key Making",
    description: "Key making and duplication for bikes and motorcycles.",
    image: "https://images.pexels.com/photos/14230711/pexels-photo-14230711.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Motorcycle ignition keys in a Royal Enfield speedometer",
  },
  {
    icon: IconCopy,
    title: "Original & Duplicate Keys",
    description: "Accurately cut replacement and spare keys.",
    image: "https://images.pexels.com/photos/35287856/pexels-photo-35287856.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Locksmith hands using a key cutting machine",
  },
  {
    icon: IconDeviceRemote,
    title: "Car Remote Key Making",
    description: "Remote key solutions for compatible vehicles.",
    image: "https://images.pexels.com/photos/39901069/pexels-photo-39901069.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Close-up of a car remote key with lock and unlock buttons",
  },
  {
    icon: IconDeviceMobile,
    title: "Smart Key Programming",
    description: "Smart key programming for compatible models.",
    image: "https://images.pexels.com/photos/4116198/pexels-photo-4116198.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Technician using a diagnostic tablet inside a vehicle",
  },
  {
    icon: IconCreditCard,
    title: "Key Card Services",
    description: "Key cards and compatible access cards.",
    image: "https://images.pexels.com/photos/10029872/pexels-photo-10029872.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Vehicle key card held inside a modern car",
  },
  {
    icon: IconSettings,
    title: "Key Cutting Services",
    description: "Precision machine-based cutting for different key types.",
    image: "https://images.pexels.com/photos/8865187/pexels-photo-8865187.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Automatic CNC milling machine working on metal",
  },
  {
    icon: IconTool,
    title: "Remote Key Solutions",
    description: "Assistance with compatible remotes and key repairs.",
    image: "https://images.pexels.com/photos/17124737/pexels-photo-17124737.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Automotive locksmith tool working at a car door lock",
  },
];

const galleryCategories = [
  "All Photos",
  "Bike Keys",
  "Smart Keys & Remotes",
  "Our Workshop",
  "Our Shop",
] as const;

type GalleryCategory = (typeof galleryCategories)[number];
type GalleryPhoto = {
  src: string;
  alt: string;
  title: string;
  category: Exclude<GalleryCategory, "All Photos">;
};

const galleryPhotos: GalleryPhoto[] = [
  {
    src: "https://cdn.builder.io/api/v1/image/assets%2F0386e426fd6841ef9ff4b646466a2204%2Fc71f24819fb24a5e9a664a642d96c145?format=webp&width=800&height=1200",
    alt: "Uploaded automotive key programming machine",
    title: "Smart key programming",
    category: "Smart Keys & Remotes",
  },
  {
    src: "https://cdn.builder.io/api/v1/image/assets%2F0386e426fd6841ef9ff4b646466a2204%2F7e307466607a48789739c9c2968aed7b?format=webp&width=800&height=1200",
    alt: "Uploaded motorcycle keys and bike remotes",
    title: "Bike keys and remotes",
    category: "Bike Keys",
  },
  {
    src: "https://cdn.builder.io/api/v1/image/assets%2F0386e426fd6841ef9ff4b646466a2204%2Fae2dd4d195f04a28aa467d016e1a4ac9?format=webp&width=800&height=1200",
    alt: "Uploaded automatic key cutting machine",
    title: "Automatic key cutting",
    category: "Our Workshop",
  },
  {
    src: "https://cdn.builder.io/api/v1/image/assets%2F0386e426fd6841ef9ff4b646466a2204%2Fe117fb3647234973a4ae1eb194fef4af?format=webp&width=800&height=1200",
    alt: "Uploaded manual key cutting machine",
    title: "Manual key cutting",
    category: "Our Workshop",
  },
  {
    src: "https://cdn.builder.io/api/v1/image/assets%2F0386e426fd6841ef9ff4b646466a2204%2F0a37ac25f20a4e2587a290ac2483346e?format=webp&width=800&height=1200",
    alt: "Uploaded Saifee Key shop exterior",
    title: "Our shop in Mahuva",
    category: "Our Shop",
  },
];

function Brand() {
  return (
    <a href="#home" className="brand" aria-label="SAIFEE KEY home">
      <span className="brand-mark"><IconKey size={25} stroke={1.7} /></span>
      <span className="brand-name">SAIFEE <b>KEY</b><small>THE KEY SPECIALISTS</small></span>
    </a>
  );
}

function PhotoGallery() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All Photos");
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);
  const photos =
    activeCategory === "All Photos"
      ? galleryPhotos
      : galleryPhotos.filter((photo) => photo.category === activeCategory);
  const selectedPhotoIndex = selectedPhoto
    ? photos.findIndex((photo) => photo.src === selectedPhoto.src)
    : -1;
  const moveSelectedPhoto = (direction: -1 | 1) => {
    if (selectedPhotoIndex < 0 || photos.length < 2) return;
    setSelectedPhoto(photos[(selectedPhotoIndex + direction + photos.length) % photos.length]!);
  };

  return (
    <>
      <div className="gallery-filters" role="group" aria-label="Filter photos by category">
        {galleryCategories.map((category) => (
          <button
            className={activeCategory === category ? "gallery-filter active" : "gallery-filter"}
            type="button"
            key={category}
            aria-pressed={activeCategory === category}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>
      {photos.length > 0 ? (
        <div className="gallery-grid">
          {photos.map((photo) => (
            <button
              className="gallery-photo"
              type="button"
              key={photo.src}
              onClick={() => setSelectedPhoto(photo)}
              aria-label={`View photo: ${photo.title}`}
            >
              <img src={photo.src} alt={photo.alt} loading="lazy" />
              <span className="gallery-photo-caption"><b>{photo.title}</b><small>{photo.category}</small></span>
            </button>
          ))}
        </div>
      ) : (
        <p className="gallery-empty">No photos in this category yet.</p>
      )}
      <Dialog open={selectedPhoto !== null} onOpenChange={(open) => !open && setSelectedPhoto(null)}>
        <DialogContent className="gallery-dialog" hideClose>
          {selectedPhoto && (
            <>
              <div className="gallery-dialog-head">
                <div className="gallery-dialog-heading">
                  <DialogClose className="gallery-dialog-back" aria-label="Back to gallery">
                    <IconChevronLeft size={17} aria-hidden="true" /> Back to gallery
                  </DialogClose>
                  <div>
                    <DialogTitle>{selectedPhoto.title}</DialogTitle>
                    <DialogDescription>{selectedPhoto.category}</DialogDescription>
                  </div>
                </div>
                <DialogClose className="gallery-dialog-close" aria-label="Close image and return to gallery">
                  <IconX size={20} aria-hidden="true" />
                </DialogClose>
              </div>
              <div className="gallery-lightbox-stage">
                <button className="gallery-lightbox-arrow" type="button" aria-label="Previous photo" disabled={photos.length < 2} onClick={() => moveSelectedPhoto(-1)}><IconChevronLeft size={25} /></button>
                <img className="gallery-dialog-image" src={selectedPhoto.src} alt={selectedPhoto.alt} />
                <button className="gallery-lightbox-arrow" type="button" aria-label="Next photo" disabled={photos.length < 2} onClick={() => moveSelectedPhoto(1)}><IconChevronRight size={25} /></button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

export default function HomeRoute() {
  return (
    <main id="home" className="saifee-site">
      <div className="topbar">
        <div className="site-wrap topbar-inner">
          <span><IconMapPin size={14} /><a href="https://maps.app.goo.gl/uvzc3eVoSenndJsx9" target="_blank" rel="noreferrer">SAIFEE KEY SHOP</a></span>
          <a href="tel:9879231862"><IconPhone size={14} /> 98792 31862</a>
        </div>
      </div>
      <header className="site-header">
        <div className="site-wrap nav-inner">
          <Brand />
          <nav aria-label="Main navigation">
            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#services">Services</a>
            <a href="#gallery">Gallery</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="nav-call" href="tel:9879231862"><IconPhone size={17} /><span>Call Now</span></a>
        </div>
      </header>

      <section className="hero">
        <div className="hero-photo" aria-hidden="true" />
        <div className="hero-shade" />
        <div className="site-wrap hero-content">
          <div className="hero-copy">
            <div className="eyebrow"><span /> CAR &amp; BIKE KEY SPECIALIST</div>
            <p className="hero-brand-lockup">SAIFEE <em>KEY</em></p>
            <h1 className="hero-title">Your Trusted Car &amp; Bike Key Specialist</h1>
            <p className="hero-subtitle">Smart Keys. Duplicate Keys. Complete Key Solutions.</p>
            <p>Car and bike key making, remote keys, smart programming and precision duplication in Mahuva.</p>
            <div className="hero-actions">
              <a className="button button-gold" href="tel:9879231862"><IconPhone size={18} /> Call Now <IconArrowRight size={18} /></a>
              <a className="button button-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer"><IconBrandWhatsapp size={18} /> WhatsApp Us</a>
            </div>
            <div className="hero-note"><span className="note-icon"><IconShieldCheck size={21} /></span><span>CAR &amp; BIKE KEY SOLUTIONS<b>Made with care and precision.</b></span></div>
          </div>
          <div className="hero-side-label">PRECISION IN EVERY DETAIL <span /></div>
        </div>
        <div className="hero-bottom site-wrap"><span>SCROLL TO EXPLORE</span><a href="#services">Explore services <IconArrowDown size={14} /></a></div>
      </section>

      <section id="services" className="services section-pad">
        <div className="site-wrap">
          <div className="section-heading">
            <div><div className="eyebrow"><span /> WHAT WE DO</div><h2>Keys for every <em>journey.</em></h2></div>
            <p>From everyday keys to compatible smart key solutions, explore our key-making services.</p>
          </div>
          <div className="service-grid">
            {services.map(({ icon: Icon, title, description, image, imageAlt }, index) => (
              <article className="service-card" key={title}>
                <div className="service-card-image"><img src={image} alt={imageAlt} loading="lazy" decoding="async" /><span className="service-image-shade" /></div>
                <div className="service-card-content">
                  <div className="card-top"><span className="service-icon"><Icon size={28} stroke={1.3} /></span><span className="service-number">{String(index + 1).padStart(2, "0")}</span></div>
                  <h3>{title}</h3><p>{description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="about section-pad">
        <div className="site-wrap">
          <div className="about-grid">
            <div className="about-intro">
              <div className="eyebrow"><span /> THE SAIFEE KEY DIFFERENCE</div>
              <h2>Modern machines.<br /><em>Keys made with care.</em></h2>
              <div className="about-copy">
                <p>SAIFEE KEY provides car and bike key making, original and duplicate keys, remote key solutions and smart key programming for compatible models. Modern key-cutting and programming equipment helps us deliver accurate work with care.</p>
                <p>From everyday spare keys to smart remotes and key cards, our Mahuva shop is here to help you find the right solution for your vehicle.</p>
                <a className="button button-gold about-contact" href="tel:9879231862"><IconPhone size={18} /> Contact Us</a>
              </div>
            </div>
          </div>
          <div className="why-heading">
            <div className="eyebrow"><span /> WHY CHOOSE US</div>
            <h3>Confidence in every <em>key.</em></h3>
          </div>
          <div className="why-grid" aria-label="Why choose SAIFEE KEY">
            <div><IconCar size={24} /><span>Car and bike key solutions</span></div>
            <div><IconCopy size={24} /><span>Original and duplicate keys</span></div>
            <div><IconSettings size={24} /><span>Modern key-making machines</span></div>
            <div><IconDeviceRemote size={24} /><span>Multiple key and remote solutions</span></div>
            <div><IconCreditCard size={24} /><span>Smart keys and key cards</span></div>
            <div><IconShieldCheck size={24} /><span>Professional, attentive service</span></div>
          </div>
        </div>
      </section>

      <section id="gallery" className="gallery-section section-pad">
        <div className="site-wrap">
          <div className="section-heading gallery-heading">
            <div><div className="eyebrow"><span /> REAL PHOTOS</div><h2>Our work, <em>up close.</em></h2></div>
            <p>Uploaded photos of keys, machines, and our Mahuva shop.</p>
          </div>
          <PhotoGallery />
        </div>
      </section>


      <section id="contact" className="contact section-pad">
        <div className="site-wrap">
          <div className="contact-heading">
            <div><div className="eyebrow"><span /> VISIT OR GET IN TOUCH</div><h2>Let's get you <em>moving.</em></h2></div>
          </div>
          <div className="contact-grid">
            <div className="contact-details">
              <h3>SAIFEE KEY</h3>
              <p><IconMapPin size={19} /> <span>{shopAddress}</span></p>
              <p><IconPhone size={19} /> <a href="tel:9879231862">9879231862</a></p>
              <div className="contact-actions">
                <a className="button button-gold" href="tel:9879231862"><IconPhone size={18} /> Call Now</a>
                <a className="button button-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer"><IconBrandWhatsapp size={18} /> WhatsApp</a>
                <a className="location-link" href={shopMapsUrl} target="_blank" rel="noreferrer"><IconMapPin size={18} /> Open in Maps <IconChevronRight size={16} /></a>
                <a className="location-link" href={directionsUrl} target="_blank" rel="noreferrer"><IconMapPin size={18} /> Get Directions <IconChevronRight size={16} /></a>
              </div>
            </div>
            <div className="map-frame"><iframe title="SAIFEE KEY at 21.089204, 71.7728525" src={mapUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="site-wrap footer-grid">
          <div className="footer-brand"><Brand /><p>Car and bike key making, duplication, remote keys and smart key solutions in Mahuva.</p></div>
          <div><h3>Services</h3><a href="#services">Car &amp; Bike Keys</a><a href="#services">Key Duplication</a><a href="#services">Remote &amp; Smart Keys</a><a href="#services">Key Cutting</a></div>
          <div><h3>Explore</h3><a href="#about">About Us</a><a href="#gallery">Gallery</a><a href="#gallery">Our Workshop</a><a href="#contact">Contact</a></div>
          <div><h3>Visit SAIFEE KEY</h3><a href="tel:9879231862">9879231862</a><p>{shopAddress}</p><a href={whatsappUrl} target="_blank" rel="noreferrer">WhatsApp us</a></div>
        </div>
        <div className="site-wrap footer-bottom"><span>© {new Date().getFullYear()} SAIFEE KEY</span><a href="#home">Back to top ↑</a></div>
      </footer>

      <div className="floating-actions" aria-label="Quick contact">
        <a className="floating-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Chat with SAIFEE KEY on WhatsApp"><IconBrandWhatsapp size={21} /><span>WhatsApp</span></a>
        <a className="floating-call" href="tel:9879231862" aria-label="Call SAIFEE KEY"><IconPhone size={20} /><span>Call Now</span></a>
      </div>
    </main>
  );
}
