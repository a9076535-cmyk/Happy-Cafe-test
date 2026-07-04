import React, { useState } from 'react';
import { Hero3D } from '@/components/Hero3D';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger 
} from '@/components/ui/accordion';
import ProductModal, { type CoffeeItem } from '@/components/ProductModal';

const imageModules = import.meta.glob('@/assets/images/*.png', { eager: true, query: '?url', import: 'default' });

function getImageUrl(name: string) {
  const path = `/src/assets/images/${name}.png`;
  return (imageModules[path] as string) || '';
}

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] },
  }),
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.82 },
  show: (i = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.55, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] },
  }),
};

function AnimatedTitle({ children, accent }: { children: string; accent?: boolean }) {
  const words = children.split(' ');
  return (
    <h2 className={`text-4xl font-serif font-bold mb-4 flex flex-wrap justify-center gap-x-3 gap-y-1 ${accent ? 'text-accent' : 'text-foreground'}`}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 28, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="inline-block"
        >
          {word}
        </motion.span>
      ))}
    </h2>
  );
}

function FloatingBeans() {
  return (
    <div className="relative h-20 overflow-hidden pointer-events-none" aria-hidden>
      {[12, 28, 44, 60, 76].map((left, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${left}%`,
            top: '50%',
            width: 6 + (i % 3) * 4,
            height: 6 + (i % 3) * 4,
            background: `rgba(212,117,41,${0.2 + i * 0.06})`,
            boxShadow: '0 0 8px rgba(212,117,41,0.25)',
          }}
          animate={{
            y: [-6, 6, -6],
            opacity: [0.4, 0.85, 0.4],
            scale: [0.9, 1.1, 0.9],
          }}
          transition={{
            duration: 2.8 + i * 0.4,
            delay: i * 0.3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

const coffees: CoffeeItem[] = [
  {
    name: 'Espresso',
    desc: 'A concentrated shot of pure energy — the soul of every great coffee.',
    price: '$3.00', img: 'espresso', origin: 'Italy', calories: '5 kcal', caffeine: '63 mg',
    ingredients: [{ label: 'Dark Roast Beans', icon: 'coffee' }, { label: 'Filtered Water', icon: 'milk' }],
  },
  {
    name: 'Americano',
    desc: 'Espresso diluted with hot water for a long, smooth black coffee.',
    price: '$3.50', img: 'americano', origin: 'USA', calories: '10 kcal', caffeine: '77 mg',
    ingredients: [{ label: 'Espresso Shot', icon: 'coffee' }, { label: 'Hot Water', icon: 'hot' }],
  },
  {
    name: 'Cappuccino',
    desc: 'Equal parts espresso, steamed milk, and thick velvety foam.',
    price: '$4.50', img: 'cappuccino', origin: 'Italy', calories: '80 kcal', caffeine: '63 mg',
    ingredients: [
      { label: 'Espresso Shot', icon: 'coffee' }, { label: 'Steamed Whole Milk', icon: 'milk' },
      { label: 'Thick Milk Foam', icon: 'milk' }, { label: 'Cocoa Powder', icon: 'sweet' },
    ],
  },
  {
    name: 'Latte',
    desc: 'Espresso with lots of steamed milk and a light, silky foam layer.',
    price: '$4.50', img: 'latte', origin: 'Italy', calories: '120 kcal', caffeine: '63 mg',
    ingredients: [
      { label: 'Espresso Shot', icon: 'coffee' }, { label: 'Steamed Whole Milk', icon: 'milk' },
      { label: 'Light Milk Foam', icon: 'milk' },
    ],
  },
  {
    name: 'Macchiato',
    desc: 'Espresso "stained" with just a dash of velvety milk foam.',
    price: '$3.75', img: 'macchiato', origin: 'Italy', calories: '15 kcal', caffeine: '63 mg',
    ingredients: [{ label: 'Espresso Shot', icon: 'coffee' }, { label: 'Milk Foam Dollop', icon: 'milk' }],
  },
  {
    name: 'Mocha',
    desc: 'Espresso meets rich chocolate in a perfectly balanced indulgence.',
    price: '$5.00', img: 'mocha', origin: 'Yemen', calories: '290 kcal', caffeine: '95 mg',
    ingredients: [
      { label: 'Espresso Shot', icon: 'coffee' }, { label: 'Dark Chocolate Syrup', icon: 'sweet' },
      { label: 'Steamed Whole Milk', icon: 'milk' }, { label: 'Whipped Cream', icon: 'milk' },
      { label: 'Cocoa Dusting', icon: 'sweet' },
    ],
  },
  {
    name: 'Flat White',
    desc: 'Double ristretto espresso with velvety microfoam milk.',
    price: '$4.25', img: 'flat-white', origin: 'Australia', calories: '100 kcal', caffeine: '130 mg',
    ingredients: [{ label: 'Double Ristretto', icon: 'coffee' }, { label: 'Whole Milk Microfoam', icon: 'milk' }],
  },
  {
    name: 'Cold Brew',
    desc: 'Slow-steeped 18 hours in cold water for a silky, smooth cup.',
    price: '$4.50', img: 'cold-brew', origin: 'USA', calories: '20 kcal', caffeine: '155 mg',
    ingredients: [
      { label: 'Coarse Ground Coffee', icon: 'coffee' }, { label: 'Cold Filtered Water', icon: 'cold' },
      { label: 'Ice Cubes', icon: 'cold' },
    ],
  },
  {
    name: 'Iced Latte',
    desc: 'Chilled espresso and cold milk poured over a glass of ice.',
    price: '$4.75', img: 'iced-latte', origin: 'USA', calories: '130 kcal', caffeine: '63 mg',
    ingredients: [
      { label: 'Espresso Shot', icon: 'coffee' }, { label: 'Cold Whole Milk', icon: 'milk' },
      { label: 'Ice Cubes', icon: 'cold' }, { label: 'Simple Syrup', icon: 'sweet' },
    ],
  },
  {
    name: 'Affogato',
    desc: 'Creamy vanilla gelato drowned in a shot of hot espresso.',
    price: '$5.50', img: 'affogato', origin: 'Italy', calories: '200 kcal', caffeine: '63 mg',
    ingredients: [{ label: 'Vanilla Gelato', icon: 'sweet' }, { label: 'Hot Espresso Shot', icon: 'coffee' }],
  },
  {
    name: 'Cortado',
    desc: 'Equal parts espresso and warm steamed milk, perfectly balanced.',
    price: '$4.00', img: 'espresso', origin: 'Spain', calories: '45 kcal', caffeine: '63 mg',
    ingredients: [{ label: 'Espresso Shot', icon: 'coffee' }, { label: 'Warm Steamed Milk', icon: 'milk' }],
  },
  {
    name: 'Lungo',
    desc: 'A long-pull espresso made with twice the water for a milder taste.',
    price: '$3.50', img: 'americano', origin: 'Italy', calories: '8 kcal', caffeine: '77 mg',
    ingredients: [{ label: 'Finely Ground Coffee', icon: 'coffee' }, { label: 'Filtered Water', icon: 'hot' }],
  },
  {
    name: 'Ristretto',
    desc: 'A short, ultra-concentrated espresso shot with intense sweetness.',
    price: '$3.00', img: 'espresso', origin: 'Italy', calories: '3 kcal', caffeine: '50 mg',
    ingredients: [{ label: 'Finely Ground Coffee', icon: 'coffee' }, { label: 'Filtered Water', icon: 'hot' }],
  },
  {
    name: 'Vienna Coffee',
    desc: 'Rich black coffee crowned with a lavish dollop of whipped cream.',
    price: '$5.00', img: 'mocha', origin: 'Austria', calories: '210 kcal', caffeine: '95 mg',
    ingredients: [
      { label: 'Black Drip Coffee', icon: 'coffee' }, { label: 'Whipped Heavy Cream', icon: 'milk' },
      { label: 'Cocoa Powder', icon: 'sweet' }, { label: 'Vanilla Extract', icon: 'sweet' },
    ],
  },
  {
    name: 'Irish Coffee',
    desc: 'Hot coffee, a measure of Irish whiskey, and a cloud of cream.',
    price: '$7.00', img: 'cappuccino', origin: 'Ireland', calories: '180 kcal', caffeine: '77 mg',
    ingredients: [
      { label: 'Hot Brewed Coffee', icon: 'coffee' }, { label: 'Irish Whiskey', icon: 'sweet' },
      { label: 'Brown Sugar', icon: 'sweet' }, { label: 'Lightly Whipped Cream', icon: 'milk' },
    ],
  },
  {
    name: 'Vietnamese Coffee',
    desc: 'Bold dark roast drip coffee sweetened with condensed milk over ice.',
    price: '$5.50', img: 'iced-latte', origin: 'Vietnam', calories: '160 kcal', caffeine: '100 mg',
    ingredients: [
      { label: 'Dark Robusta Coffee', icon: 'coffee' }, { label: 'Sweetened Condensed Milk', icon: 'milk' },
      { label: 'Ice Cubes', icon: 'cold' },
    ],
  },
  {
    name: 'Dalgona Coffee',
    desc: 'Pillowy whipped coffee cloud floating on cold, creamy milk.',
    price: '$6.00', img: 'latte', origin: 'South Korea', calories: '130 kcal', caffeine: '68 mg',
    ingredients: [
      { label: 'Instant Coffee', icon: 'coffee' }, { label: 'White Sugar', icon: 'sweet' },
      { label: 'Hot Water', icon: 'hot' }, { label: 'Cold Whole Milk', icon: 'milk' },
      { label: 'Ice Cubes', icon: 'cold' },
    ],
  },
  {
    name: 'Bulletproof Coffee',
    desc: 'High-performance coffee blended with butter and MCT oil.',
    price: '$6.00', img: 'flat-white', origin: 'USA', calories: '230 kcal', caffeine: '95 mg',
    ingredients: [
      { label: 'Brewed Coffee', icon: 'coffee' }, { label: 'Grass-Fed Butter', icon: 'milk' },
      { label: 'MCT Oil', icon: 'other' },
    ],
  },
  {
    name: 'Turkish Coffee',
    desc: 'Unfiltered, finely ground coffee simmered to a deep, rich brew.',
    price: '$4.50', img: 'espresso', origin: 'Turkey', calories: '5 kcal', caffeine: '50 mg',
    ingredients: [
      { label: 'Extra Fine Ground Coffee', icon: 'coffee' }, { label: 'Cold Water', icon: 'cold' },
      { label: 'Sugar (optional)', icon: 'sweet' }, { label: 'Cardamom', icon: 'sweet' },
    ],
  },
  {
    name: 'Nitro Cold Brew',
    desc: 'Velvety cold brew charged with nitrogen for a creamy, cascading pour.',
    price: '$5.50', img: 'cold-brew', origin: 'USA', calories: '30 kcal', caffeine: '155 mg',
    ingredients: [
      { label: 'Cold Brew Concentrate', icon: 'coffee' }, { label: 'Nitrogen Gas', icon: 'cold' },
      { label: 'Filtered Cold Water', icon: 'cold' },
    ],
  },
];

const chefs = [
  { name: 'Ansh', title: 'Head Barista', bio: 'Master of latte art and coffee roasting.', img: 'chef-ansh' },
  { name: 'Shashi', title: 'Lead Roaster', bio: 'Selects the finest beans from around the world.', img: 'chef-shashi' },
  { name: 'Akansha', title: 'Pastry Chef', bio: 'Bakes the magical treats you love.', img: 'chef-akansha' },
  { name: 'Swati', title: 'Creative Barista', bio: 'Inventor of our signature seasonal drinks.', img: 'chef-swati' }
];

const faqItems = [
  { q: 'What are your opening hours?', a: 'We are open everyday from 7:00 AM to 8:00 PM. Weekends we close at 9:00 PM. We believe great coffee should be available whenever you need it.' },
  { q: 'Do you offer vegan options?', a: 'Yes! We offer oat, almond, and soy milk alternatives, alongside a variety of vegan pastries baked fresh daily in our kitchen.' },
  { q: 'Is there free WiFi?', a: 'Absolutely. We provide high-speed complimentary WiFi for all our guests. We love seeing remote workers and students enjoying our space.' },
  { q: 'Do you accept reservations?', a: 'We operate on a first-come, first-served basis for small groups. For groups larger than 6, please contact us via WhatsApp ahead of time.' },
  { q: 'Do you have a loyalty program?', a: 'Yes, our Happy Beans program! Collect a stamp for every coffee. Your 10th coffee is on us, and you get a free pastry on your birthday.' },
  { q: 'Do you offer catering or delivery?', a: 'We offer office catering for local businesses, including fresh coffee boxes and pastry platters. For individual deliveries, find us on major delivery apps.' },
];

export default function Home() {
  const [selected, setSelected] = useState<CoffeeItem | null>(null);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground overflow-x-hidden">
      {/* Nav */}
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border"
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-serif text-2xl font-bold text-primary">Happy Cafe</span>
          <div className="space-x-6 text-sm font-medium">
            {['menu', 'team', 'faq'].map((id) => (
              <motion.a
                key={id}
                href={`#${id}`}
                className="hover:text-primary transition-colors capitalize"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.94 }}
              >
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </motion.a>
            ))}
          </div>
        </div>
      </motion.nav>

      <Hero3D />

      {/* ── Menu ── */}
      <section id="menu" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <AnimatedTitle accent>Our Classics</AnimatedTitle>
          <motion.p
            className="text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Every cup is a story waiting to be told. Tap any drink to explore its ingredients.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {coffees.map((coffee, i) => (
            <motion.div
              key={coffee.name}
              custom={i % 8}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-40px' }}
              whileHover={{ y: -6, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setSelected(coffee)}
              className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/40 hover:shadow-[0_8px_40px_rgba(212,117,41,0.18)] transition-shadow cursor-pointer"
            >
              <div className="aspect-square bg-muted relative overflow-hidden">
                {getImageUrl(coffee.img) ? (
                  <motion.img
                    src={getImageUrl(coffee.img)}
                    alt={coffee.name}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.5 }}
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-secondary/50">
                    <span className="font-serif text-2xl text-primary/40">{coffee.name[0]}</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <motion.div
                  className="absolute bottom-2 right-2 bg-primary text-primary-foreground text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wide"
                  initial={{ opacity: 0, scale: 0.7 }}
                  whileHover={{ opacity: 1, scale: 1 }}
                >
                  View Details
                </motion.div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-serif font-bold text-lg">{coffee.name}</h3>
                  <span className="text-primary font-bold">{coffee.price}</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{coffee.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <FloatingBeans />

      {/* ── Team ── */}
      <section id="team" className="py-24 px-6 bg-secondary/30 relative overflow-hidden">
        {/* subtle radial background */}
        <div className="absolute inset-0 pointer-events-none" style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(212,117,41,0.05) 0%, transparent 70%)'
        }} />
        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-16">
            <AnimatedTitle accent>Meet the Artisans</AnimatedTitle>
            <motion.p
              className="text-muted-foreground max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              The passion behind every pour.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {chefs.map((chef, i) => (
              <motion.div
                key={chef.name}
                custom={i}
                variants={scaleIn}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '-40px' }}
                className="text-center group"
              >
                <motion.div
                  className="w-48 h-48 mx-auto rounded-full bg-muted overflow-hidden mb-6 border-4 border-background shadow-lg relative"
                  whileHover={{ scale: 1.08, boxShadow: '0 0 40px rgba(212,117,41,0.35)' }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ duration: 0.35 }}
                >
                  {getImageUrl(chef.img) ? (
                    <motion.img
                      src={getImageUrl(chef.img)}
                      alt={chef.name}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.12 }}
                      transition={{ duration: 0.5 }}
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-primary/10">
                      <span className="font-serif text-4xl text-primary/40">{chef.name[0]}</span>
                    </div>
                  )}
                </motion.div>
                <motion.h3
                  className="font-serif font-bold text-xl"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.07 }}
                >
                  {chef.name}
                </motion.h3>
                <motion.p
                  className="text-primary text-sm font-medium mb-3"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.07 }}
                >
                  {chef.title}
                </motion.p>
                <motion.p
                  className="text-sm text-muted-foreground leading-relaxed px-4"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.07 }}
                >
                  {chef.bio}
                </motion.p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <FloatingBeans />

      {/* ── FAQ ── */}
      <section id="faq" className="py-24 px-6 max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <AnimatedTitle accent>Common Questions</AnimatedTitle>
          <motion.p
            className="text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Everything you need to know about Happy Cafe.
          </motion.p>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-2">
          {faqItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -32 : 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.55, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
            >
              <AccordionItem value={`item-${i}`} className="border border-border rounded-xl px-2 overflow-hidden">
                <AccordionTrigger className="text-base sm:text-lg font-serif hover:text-primary transition-colors">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            </motion.div>
          ))}
        </Accordion>
      </section>

      {/* ── Footer ── */}
      <motion.footer
        className="bg-accent text-accent-foreground py-16 px-6 border-t border-border/10 relative overflow-hidden"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center relative z-10 gap-8">
          <motion.div
            className="text-center md:text-left"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="font-serif text-3xl font-bold mb-2 text-primary-foreground">Happy Cafe</h3>
            <p className="text-accent-foreground/70 text-sm">123 Coffee Lane, Brew District</p>
            <p className="text-accent-foreground/70 text-sm">Mon-Sun: 7am - 8pm</p>
          </motion.div>

          <motion.a
            href="https://wa.me/918882765817"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-[#25D366] text-white px-8 py-4 rounded-full font-bold shadow-lg"
            animate={{
              boxShadow: ['0 0 0 0 rgba(37,211,102,0.4)', '0 0 0 20px rgba(37,211,102,0)'],
            }}
            transition={{ duration: 1.5, repeat: Infinity }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
          >
            Chat with us on WhatsApp
          </motion.a>
        </div>
      </motion.footer>

      <ProductModal
        coffee={selected}
        imageUrl={selected ? getImageUrl(selected.img) : ''}
        onClose={() => setSelected(null)}
      />
    </div>
  );
}
