import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

import galleryClassroom from "@/assets/gallery-classroom.jpg";
import galleryResults from "@/assets/gallery-results.jpg";
import galleryLab from "@/assets/gallery-lab.jpg";
import galleryTeaching from "@/assets/gallery-teaching.jpg";
import galleryAwards from "@/assets/gallery-awards.jpg";
import galleryStudy from "@/assets/gallery-study.jpg";

const images = [
  { src: galleryClassroom, alt: "Classroom session", caption: "Interactive Classroom Sessions" },
  { src: galleryResults, alt: "Students celebrating results", caption: "Celebrating Outstanding Results" },
  { src: galleryLab, alt: "Lab practical session", caption: "Hands-on Lab Practicals" },
  { src: galleryTeaching, alt: "Biology teaching", caption: "Expert Faculty in Action" },
  { src: galleryAwards, alt: "Award ceremony", caption: "Annual Award Ceremony" },
  { src: galleryStudy, alt: "Group study", caption: "Collaborative Learning" },
];

const GallerySection = () => {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section id="gallery" className="section-padding bg-background">
      <div className="container-narrow mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
            Life at Biradar Classes
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-2">
            Gallery
          </h2>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
            A glimpse into our classrooms, labs, and student achievements.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((img, i) => (
            <motion.button
              key={img.alt}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              onClick={() => setSelected(i)}
              className="group relative rounded-xl overflow-hidden aspect-[4/3] cursor-pointer focus:outline-none focus:ring-2 focus:ring-secondary"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/50 transition-colors duration-300 flex items-end">
                <span className="text-primary-foreground text-sm font-heading font-semibold p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  {img.caption}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-primary/90 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <button
              onClick={() => setSelected(null)}
              className="absolute top-6 right-6 text-primary-foreground hover:text-secondary transition-colors"
            >
              <X className="w-8 h-8" />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={images[selected].src}
                alt={images[selected].alt}
                className="w-full rounded-xl shadow-2xl"
              />
              <p className="text-primary-foreground text-center mt-4 font-heading font-semibold text-lg">
                {images[selected].caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GallerySection;
