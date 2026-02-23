import { motion } from "framer-motion";
import { Dna, Atom, FlaskConical, Calculator } from "lucide-react";

const courses = [
  {
    icon: Dna,
    title: "Biology",
    color: "text-accent-foreground",
    bg: "bg-accent",
    topics: ["Botany & Zoology", "Human Physiology", "Genetics & Evolution", "Ecology & Environment"],
  },
  {
    icon: Atom,
    title: "Physics",
    color: "text-primary",
    bg: "bg-primary/10",
    topics: ["Mechanics & Waves", "Electrodynamics", "Optics & Modern Physics", "Thermodynamics"],
  },
  {
    icon: FlaskConical,
    title: "Chemistry",
    color: "text-secondary",
    bg: "bg-secondary/10",
    topics: ["Organic Chemistry", "Inorganic Chemistry", "Physical Chemistry", "Analytical Chemistry"],
  },
  {
    icon: Calculator,
    title: "Mathematics",
    color: "text-primary",
    bg: "bg-primary/10",
    topics: ["Calculus & Algebra", "Coordinate Geometry", "Trigonometry", "Statistics & Probability"],
  },
];

const CoursesSection = () => {
  return (
    <section id="courses" className="section-padding bg-background">
      <div className="container-narrow mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
            Our Courses
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-2">
            Subjects We Teach
          </h2>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
            Focused coaching for 11th & 12th Science students preparing for Board Exams and NEET.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course, i) => (
            <motion.div
              key={course.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card rounded-xl p-6 shadow-[var(--card-shadow)] hover:shadow-[var(--card-shadow-hover)] transition-all duration-300 group border border-border"
            >
              <div className={`w-14 h-14 rounded-xl ${course.bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                <course.icon className={`w-7 h-7 ${course.color}`} />
              </div>
              <h3 className="font-heading font-bold text-xl text-foreground mb-1">{course.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">11th & 12th Standard</p>
              <ul className="space-y-2">
                {course.topics.map((topic) => (
                  <li key={topic} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-1.5 shrink-0" />
                    {topic}
                  </li>
                ))}
              </ul>
              <div className="mt-5 pt-4 border-t border-border">
                <span className="text-xs font-medium text-secondary uppercase tracking-wider">
                  Board + NEET Prep
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoursesSection;
