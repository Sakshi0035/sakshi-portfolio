import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import gsap from "gsap";
import {
  BookOpen,
  Coffee,
  Headphones,
  Instagram,
  Laptop,
  Linkedin,
  Mail,
  NotebookPen,
  PenLine,
  Pin,
  Sparkles,
  StickyNote,
  X,
} from "lucide-react";
import "./styles.css";

const introPhrases = [
  "Who is Sakshi?",
  "Creator?",
  "Designer?",
  "Explorer?",
  "Sakshi is still figuring it out.",
];

const notes = [
  ["AI Explorer", "I test tools, prompts, workflows, and creative possibilities to understand what AI can help people make."],
  ["Presentation Designer", "I enjoy turning messy thoughts into clear visual stories with rhythm, hierarchy, and personality."],
  ["Creative Thinker", "Ideas become interesting when they are touched, rearranged, questioned, and rebuilt."],
  ["Experimenter", "I like trying the small version first, learning from it, and then making it sharper."],
  ["Learner", "Curiosity keeps me moving. Every new tool is another room to explore."],
  ["Builder", "I learn best when something real appears on the screen because of an idea I followed."],
];

const journeySteps = [
  ["Discover", "Finding new tools, references, creators, and concepts that spark fresh questions."],
  ["Try", "Making quick experiments, rough slides, AI videos, prompts, boards, and prototypes."],
  ["Refine", "Improving structure, visuals, pacing, and clarity until the idea starts to feel alive."],
  ["Share", "Turning learning into something someone else can see, use, understand, or enjoy."],
];

const deskObjects = [
  ["Laptop", "AI Tools, prompt engineering, automation ideas", Laptop],
  ["Notebook", "Learning journey, research, reflection", NotebookPen],
  ["Sticky Notes", "Creative thinking, ideas, storytelling", StickyNote],
  ["Coffee Cup", "Daily motivation, consistency, personal growth", Coffee],
  ["Headphones", "Focus, content creation, video experiments", Headphones],
  ["Pen", "Presentation design, communication, visual notes", PenLine],
];

const books = [
  ["AI Video Experiments", "Testing how prompts, timing, references, and creative direction shape short AI video scenes."],
  ["Story Decks", "Designing presentations that explain ideas clearly while still feeling personal and premium."],
  ["Automation Ideas", "Collecting small workflow concepts where AI can reduce repetition and support creativity."],
  ["Digital Experiments", "Building interactive concepts that make learning feel playful, tactile, and memorable."],
];

const labItems = [
  "AI Workflows",
  "AI Video Creation",
  "Creative Automation",
  "Interactive Experiences",
  "Digital Creativity",
  "Future Technology",
];

const envelopes = [
  ["What I'm learning", "How AI, design, video, and interaction can come together in one creative workflow."],
  ["What inspires me", "Clean visuals, clever tools, curious people, and ideas that feel simple but powerful."],
  ["Favorite projects", "Projects where the process teaches as much as the final output."],
  ["What I want next", "To build more interactive stories, creative automations, and AI-assisted experiences."],
];

function App() {
  const [entered, setEntered] = useState(false);

  return (
    <div className="app">
      <AnimatePresence mode="wait">
        {!entered ? <Opening key="opening" onEnter={() => setEntered(true)} /> : <Experience key="experience" />}
      </AnimatePresence>
    </div>
  );
}

function Opening({ onEnter }) {
  const [text, setText] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let phrase = 0;
    let char = 0;
    let deleting = false;
    let timeout;

    const tick = () => {
      const current = introPhrases[phrase];
      setText(current.slice(0, char));

      if (!deleting && char < current.length) char += 1;
      else if (!deleting && phrase === introPhrases.length - 1) {
        setDone(true);
        return;
      } else if (!deleting) deleting = true;
      else if (char > 0) char -= 1;
      else {
        deleting = false;
        phrase += 1;
      }

      timeout = window.setTimeout(tick, deleting ? 42 : 72);
    };

    tick();
    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <motion.section className="opening" exit={{ opacity: 0, scale: 1.02 }} transition={{ duration: 0.65 }}>
      <button className={`type-stage ${done ? "ready" : ""}`} onClick={done ? onEnter : undefined}>
        <span>{text}</span>
        <i />
        {done && <small>Click to Enter</small>}
      </button>
    </motion.section>
  );
}

function Experience() {
  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7 }}>
      <HeroTiles />
      <MemoryWall />
      <Pathway />
      <Desk />
      <Bookshelf />
      <LabWall />
      <MysteryEnvelopes />
      <ContactLetter />
    </motion.main>
  );
}

function HeroTiles() {
  const [assembled, setAssembled] = useState(false);
  const wrap = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 60, damping: 22 });
  const springY = useSpring(y, { stiffness: 60, damping: 22 });

  useEffect(() => {
    if (!wrap.current) return;
    gsap.fromTo(
      wrap.current.querySelectorAll(".portrait-tile"),
      { opacity: 0, y: 50, rotate: () => gsap.utils.random(-8, 8) },
      { opacity: 1, y: 0, rotate: 0, stagger: 0.018, duration: 0.8, ease: "power3.out" }
    );
  }, []);

  const tiles = useMemo(() => Array.from({ length: 48 }), []);

  return (
    <section
      className={`tile-hero ${assembled ? "assembled" : ""}`}
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - rect.left - rect.width / 2) / 24);
        y.set((event.clientY - rect.top - rect.height / 2) / 24);
      }}
    >
      <div className="hero-copy">
        <p>Interactive Portfolio</p>
        <h1>Move. Click. Discover Sakshi.</h1>
      </div>
      <motion.button
        ref={wrap}
        className="portrait-grid"
        style={{ x: springX, y: springY }}
        onClick={() => setAssembled(true)}
        aria-label="Assemble Sakshi portrait"
      >
        {tiles.map((_, index) => (
          <span
            className="portrait-tile"
            key={index}
            style={{
              "--col": index % 8,
              "--row": Math.floor(index / 8),
              "--float-x": `${((index % 8) - 3.5) * 8}px`,
              "--float-y": `${(Math.floor(index / 8) - 2.5) * 8}px`,
            }}
          />
        ))}
      </motion.button>
      <AnimatePresence>
        {assembled && (
          <motion.div className="assembled-text" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h2>Hi, I'm Sakshi.</h2>
            <p>I learn by building.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function MemoryWall() {
  const [open, setOpen] = useState(null);
  return (
    <section className="memory-wall">
      <SectionTitle kicker="Memory Wall" title="Click a note. Unfold a part of the story." />
      <div className="notes-grid">
        {notes.map(([title, story], index) => (
          <motion.button
            className={`note note-${index + 1}`}
            key={title}
            whileHover={{ y: -10, rotate: 0 }}
            onClick={() => setOpen(open === index ? null : index)}
            layout
          >
            <strong>{title}</strong>
            <AnimatePresence>{open === index && <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>{story}</motion.p>}</AnimatePresence>
          </motion.button>
        ))}
      </div>
    </section>
  );
}

function Pathway() {
  return (
    <section className="pathway">
      <SectionTitle kicker="Journey" title="A walking path of experiments." />
      <div className="path-line">
        {journeySteps.map(([title, text], index) => (
          <motion.article
            key={title}
            className="path-step"
            initial={{ opacity: 0, x: index % 2 ? 90 : -90 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <span className="footsteps">{index % 2 ? "◖ ◗" : "◗ ◖"}</span>
            <div className="scene-card" tabIndex={0}>
              <small>Step {index + 1}</small>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Desk() {
  const [active, setActive] = useState(0);
  return (
    <section className="desk-section">
      <SectionTitle kicker="Skills Desk" title="Skills live inside the objects." />
      <div className="desk">
        {deskObjects.map(([label, skillsText, Icon], index) => (
          <motion.button
            key={label}
            className={`desk-object object-${index + 1} ${active === index ? "active" : ""}`}
            whileHover={{ y: -8, rotateX: 8 }}
            onClick={() => setActive(index)}
          >
            <Icon size={38} />
            <span>{label}</span>
          </motion.button>
        ))}
        <motion.div className="desk-reveal" key={active} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
          <Sparkles size={20} />
          {deskObjects[active][1]}
        </motion.div>
      </div>
    </section>
  );
}

function Bookshelf() {
  const [book, setBook] = useState(null);
  return (
    <section className="books-section">
      <SectionTitle kicker="Projects" title="Pull a book from the shelf." />
      <div className="shelf">
        {books.map(([title, detail], index) => (
          <motion.button
            key={title}
            className={`book book-${index + 1}`}
            whileHover={{ y: -24, rotate: -2 }}
            onClick={() => setBook(index)}
          >
            <span>{title}</span>
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {book !== null && (
          <motion.div className="book-modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.article initial={{ scale: 0.86, rotateY: -18 }} animate={{ scale: 1, rotateY: 0 }} exit={{ scale: 0.86, rotateY: 18 }}>
              <button className="close" onClick={() => setBook(null)} aria-label="Close project"><X size={20} /></button>
              <BookOpen size={42} />
              <h3>{books[book][0]}</h3>
              <p>{books[book][1]}</p>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function LabWall() {
  return (
    <section className="lab-section">
      <SectionTitle kicker="Currently Exploring" title="Drag the pinned ideas around." />
      <div className="lab-wall">
        {labItems.map((item, index) => (
          <motion.div
            drag
            dragElastic={0.16}
            dragConstraints={{ left: -120, right: 120, top: -80, bottom: 80 }}
            whileDrag={{ scale: 1.08, rotate: 0, zIndex: 10 }}
            className={`lab-item lab-${index + 1}`}
            key={item}
          >
            <Pin size={18} />
            <span>{item}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function MysteryEnvelopes() {
  const [open, setOpen] = useState(null);
  return (
    <section className="envelope-section">
      <SectionTitle kicker="Things About Me" title="Open a mystery envelope." />
      <div className="envelope-grid">
        {envelopes.map(([title, body], index) => (
          <motion.button
            className={`envelope ${open === index ? "open" : ""}`}
            key={title}
            onClick={() => setOpen(open === index ? null : index)}
            whileHover={{ y: -8 }}
            layout
          >
            <span className="flap" />
            <strong>{title}</strong>
            <AnimatePresence>{open === index && <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 14 }}>{body}</motion.p>}</AnimatePresence>
          </motion.button>
        ))}
      </div>
    </section>
  );
}

function ContactLetter() {
  return (
    <section className="contact-letter">
      <motion.div className="letter" initial={{ rotateX: -18, opacity: 0 }} whileInView={{ rotateX: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
        <p className="script">Let's Connect</p>
        <h2>Sakshi Madgundi</h2>
        <div className="letter-links">
          <a href="mailto:sakshimadgundi2020@gmail.com"><Mail size={20} /> sakshimadgundi2020@gmail.com</a>
          <a href="https://www.instagram.com/s4kshi_20" target="_blank" rel="noreferrer"><Instagram size={20} /> @s4kshi_20</a>
          <a href="https://www.linkedin.com/in/sakshi-madgundi-724a7a381" target="_blank" rel="noreferrer"><Linkedin size={20} /> LinkedIn</a>
        </div>
      </motion.div>
    </section>
  );
}

function SectionTitle({ kicker, title }) {
  return (
    <div className="section-title">
      <p>{kicker}</p>
      <h2>{title}</h2>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
