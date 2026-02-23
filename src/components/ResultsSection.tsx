import { motion } from "framer-motion";
import { Trophy, Star, Quote } from "lucide-react";

const toppers = [
  { name: "Priya Sharma", score: "98.6%", exam: "Board Exam 2024", subject: "Biology" },
  { name: "Rahul Patil", score: "97.2%", exam: "Board Exam 2024", subject: "Physics" },
  { name: "Sneha Desai", score: "96.8%", exam: "Board Exam 2024", subject: "Chemistry" },
  { name: "Amit Kulkarni", score: "NEET AIR 450", exam: "NEET 2024", subject: "Overall" },
];

const testimonials = [
  {
    text: "Biradar sir's teaching methodology made complex Biology concepts very easy to understand. I scored 98% in my board exam!",
    name: "Anjali R.",
    role: "12th Science Student",
  },
  {
    text: "The personal attention and doubt-clearing sessions helped me crack NEET. Forever grateful to Biradar Classes.",
    name: "Vikram S.",
    role: "NEET 2024 Qualifier",
  },
  {
    text: "My son improved from 65% to 92% in just one year. The teachers are dedicated and the study material is excellent.",
    name: "Mrs. Kulkarni",
    role: "Parent",
  },
];

const ResultsSection = () => {
  return (
    <section id="results" className="section-padding bg-muted">
      <div className="container-narrow mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
            Results & Achievements
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-2">
            Our Students Excel
          </h2>
        </motion.div>

        {/* Toppers */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {toppers.map((topper, i) => (
            <motion.div
              key={topper.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card rounded-xl p-5 text-center border border-border shadow-[var(--card-shadow)]"
            >
              <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-3">
                <Trophy className="w-6 h-6 text-secondary" />
              </div>
              <div className="font-heading font-bold text-2xl text-secondary">{topper.score}</div>
              <div className="font-heading font-semibold text-foreground mt-1">{topper.name}</div>
              <div className="text-xs text-muted-foreground mt-1">{topper.exam}</div>
              <span className="inline-block mt-2 text-xs bg-accent text-accent-foreground px-2 py-0.5 rounded-full">
                {topper.subject}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-card rounded-xl p-6 border border-border relative"
            >
              <Quote className="w-8 h-8 text-secondary/20 absolute top-4 right-4" />
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-secondary text-secondary" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">"{t.text}"</p>
              <div>
                <div className="font-heading font-semibold text-foreground text-sm">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ResultsSection;
