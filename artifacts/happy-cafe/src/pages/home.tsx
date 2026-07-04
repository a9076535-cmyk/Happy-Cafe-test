import React, { useState } from 'react';
import { Hero3D } from '@/components/Hero3D';
import { motion } from 'framer-motion';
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

const coffees: CoffeeItem[] = [
  {
    name: 'Espresso',
    desc: 'A concentrated shot of pure energy — the soul of every great coffee.',
    price: '$3.00',
    img: 'espresso',
    origin: 'Italy',
    calories: '5 kcal',
    caffeine: '63 mg',
    ingredients: [
      { label: 'Dark Roast Beans', icon: 'coffee' },
      { label: 'Filtered Water', icon: 'milk' },
    ],
  },
  {
    name: 'Americano',
    desc: 'Espresso diluted with hot water for a long, smooth black coffee.',
    price: '$3.50',
    img: 'americano',
    origin: 'USA',
    calories: '10 kcal',
    caffeine: '77 mg',
    ingredients: [
      { label: 'Espresso Shot', icon: 'coffee' },
      { label: 'Hot Water', icon: 'hot' },
    ],
  },
  {
    name: 'Cappuccino',
    desc: 'Equal parts espresso, steamed milk, and thick velvety foam.',
    price: '$4.50',
    img: 'cappuccino',
    origin: 'Italy',
    calories: '80 kcal',
    caffeine: '63 mg',
    ingredients: [
      { label: 'Espresso Shot', icon: 'coffee' },
      { label: 'Steamed Whole Milk', icon: 'milk' },
      { label: 'Thick Milk Foam', icon: 'milk' },
      { label: 'Cocoa Powder (optional)', icon: 'sweet' },
    ],
  },
  {
    name: 'Latte',
    desc: 'Espresso with lots of steamed milk and a light, silky foam layer.',
    price: '$4.50',
    img: 'latte',
    origin: 'Italy',
    calories: '120 kcal',
    caffeine: '63 mg',
    ingredients: [
      { label: 'Espresso Shot', icon: 'coffee' },
      { label: 'Steamed Whole Milk', icon: 'milk' },
      { label: 'Light Milk Foam', icon: 'milk' },
    ],
  },
  {
    name: 'Macchiato',
    desc: 'Espresso "stained" with just a dash of velvety milk foam.',
    price: '$3.75',
    img: 'macchiato',
    origin: 'Italy',
    calories: '15 kcal',
    caffeine: '63 mg',
    ingredients: [
      { label: 'Espresso Shot', icon: 'coffee' },
      { label: 'Milk Foam Dollop', icon: 'milk' },
    ],
  },
  {
    name: 'Mocha',
    desc: 'Espresso meets rich chocolate in a perfectly balanced indulgence.',
    price: '$5.00',
    img: 'mocha',
    origin: 'Yemen',
    calories: '290 kcal',
    caffeine: '95 mg',
    ingredients: [
      { label: 'Espresso Shot', icon: 'coffee' },
      { label: 'Dark Chocolate Syrup', icon: 'sweet' },
      { label: 'Steamed Whole Milk', icon: 'milk' },
      { label: 'Whipped Cream', icon: 'milk' },
      { label: 'Cocoa Dusting', icon: 'sweet' },
    ],
  },
  {
    name: 'Flat White',
    desc: 'Double ristretto espresso with velvety microfoam milk.',
    price: '$4.25',
    img: 'flat-white',
    origin: 'Australia',
    calories: '100 kcal',
    caffeine: '130 mg',
    ingredients: [
      { label: 'Double Ristretto', icon: 'coffee' },
      { label: 'Whole Milk Microfoam', icon: 'milk' },
    ],
  },
  {
    name: 'Cold Brew',
    desc: 'Slow-steeped 18 hours in cold water for a silky, smooth cup.',
    price: '$4.50',
    img: 'cold-brew',
    origin: 'USA',
    calories: '20 kcal',
    caffeine: '155 mg',
    ingredients: [
      { label: 'Coarse Ground Coffee', icon: 'coffee' },
      { label: 'Cold Filtered Water', icon: 'cold' },
      { label: 'Ice Cubes', icon: 'cold' },
    ],
  },
  {
    name: 'Iced Latte',
    desc: 'Chilled espresso and cold milk poured over a glass of ice.',
    price: '$4.75',
    img: 'iced-latte',
    origin: 'USA',
    calories: '130 kcal',
    caffeine: '63 mg',
    ingredients: [
      { label: 'Espresso Shot', icon: 'coffee' },
      { label: 'Cold Whole Milk', icon: 'milk' },
      { label: 'Ice Cubes', icon: 'cold' },
      { label: 'Simple Syrup (optional)', icon: 'sweet' },
    ],
  },
  {
    name: 'Affogato',
    desc: 'Creamy vanilla gelato drowned in a shot of hot espresso.',
    price: '$5.50',
    img: 'affogato',
    origin: 'Italy',
    calories: '200 kcal',
    caffeine: '63 mg',
    ingredients: [
      { label: 'Vanilla Gelato', icon: 'sweet' },
      { label: 'Hot Espresso Shot', icon: 'coffee' },
    ],
  },
  {
    name: 'Cortado',
    desc: 'Equal parts espresso and warm steamed milk, perfectly balanced.',
    price: '$4.00',
    img: 'espresso',
    origin: 'Spain',
    calories: '45 kcal',
    caffeine: '63 mg',
    ingredients: [
      { label: 'Espresso Shot', icon: 'coffee' },
      { label: 'Warm Steamed Milk', icon: 'milk' },
    ],
  },
  {
    name: 'Lungo',
    desc: 'A long-pull espresso made with twice the water for a milder taste.',
    price: '$3.50',
    img: 'americano',
    origin: 'Italy',
    calories: '8 kcal',
    caffeine: '77 mg',
    ingredients: [
      { label: 'Finely Ground Coffee', icon: 'coffee' },
      { label: 'Filtered Water (long pull)', icon: 'hot' },
    ],
  },
  {
    name: 'Ristretto',
    desc: 'A short, ultra-concentrated espresso shot with intense sweetness.',
    price: '$3.00',
    img: 'espresso',
    origin: 'Italy',
    calories: '3 kcal',
    caffeine: '50 mg',
    ingredients: [
      { label: 'Finely Ground Coffee', icon: 'coffee' },
      { label: 'Filtered Water (short pull)', icon: 'hot' },
    ],
  },
  {
    name: 'Vienna Coffee',
    desc: 'Rich black coffee crowned with a lavish dollop of whipped cream.',
    price: '$5.00',
    img: 'mocha',
    origin: 'Austria',
    calories: '210 kcal',
    caffeine: '95 mg',
    ingredients: [
      { label: 'Black Drip Coffee', icon: 'coffee' },
      { label: 'Whipped Heavy Cream', icon: 'milk' },
      { label: 'Cocoa Powder', icon: 'sweet' },
      { label: 'Vanilla Extract', icon: 'sweet' },
    ],
  },
  {
    name: 'Irish Coffee',
    desc: 'Hot coffee, a measure of Irish whiskey, and a cloud of cream.',
    price: '$7.00',
    img: 'cappuccino',
    origin: 'Ireland',
    calories: '180 kcal',
    caffeine: '77 mg',
    ingredients: [
      { label: 'Hot Brewed Coffee', icon: 'coffee' },
      { label: 'Irish Whiskey', icon: 'sweet' },
      { label: 'Brown Sugar', icon: 'sweet' },
      { label: 'Lightly Whipped Cream', icon: 'milk' },
    ],
  },
  {
    name: 'Vietnamese Coffee',
    desc: 'Bold dark roast drip coffee sweetened with condensed milk over ice.',
    price: '$5.50',
    img: 'iced-latte',
    origin: 'Vietnam',
    calories: '160 kcal',
    caffeine: '100 mg',
    ingredients: [
      { label: 'Dark Robusta Drip Coffee', icon: 'coffee' },
      { label: 'Sweetened Condensed Milk', icon: 'milk' },
      { label: 'Ice Cubes', icon: 'cold' },
    ],
  },
  {
    name: 'Dalgona Coffee',
    desc: 'Pillowy whipped coffee cloud floating on cold, creamy milk.',
    price: '$6.00',
    img: 'latte',
    origin: 'South Korea',
    calories: '130 kcal',
    caffeine: '68 mg',
    ingredients: [
      { label: 'Instant Coffee', icon: 'coffee' },
      { label: 'White Sugar', icon: 'sweet' },
      { label: 'Hot Water', icon: 'hot' },
      { label: 'Cold Whole Milk', icon: 'milk' },
      { label: 'Ice Cubes', icon: 'cold' },
    ],
  },
  {
    name: 'Bulletproof Coffee',
    desc: 'High-performance coffee blended with butter and MCT oil for lasting energy.',
    price: '$6.00',
    img: 'flat-white',
    origin: 'USA',
    calories: '230 kcal',
    caffeine: '95 mg',
    ingredients: [
      { label: 'Brewed Coffee', icon: 'coffee' },
      { label: 'Grass-Fed Unsalted Butter', icon: 'milk' },
      { label: 'MCT Oil', icon: 'other' },
    ],
  },
  {
    name: 'Turkish Coffee',
    desc: 'Unfiltered, finely ground coffee simmered to a deep, rich brew.',
    price: '$4.50',
    img: 'espresso',
    origin: 'Turkey',
    calories: '5 kcal',
    caffeine: '50 mg',
    ingredients: [
      { label: 'Extra Finely Ground Coffee', icon: 'coffee' },
      { label: 'Cold Water', icon: 'cold' },
      { label: 'Sugar (optional)', icon: 'sweet' },
      { label: 'Cardamom (optional)', icon: 'sweet' },
    ],
  },
  {
    name: 'Nitro Cold Brew',
    desc: 'Velvety cold brew charged with nitrogen for a creamy, cascading pour.',
    price: '$5.50',
    img: 'cold-brew',
    origin: 'USA',
    calories: '30 kcal',
    caffeine: '155 mg',
    ingredients: [
      { label: 'Cold Brew Concentrate', icon: 'coffee' },
      { label: 'Nitrogen Gas', icon: 'cold' },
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

export default function Home() {
  const [selected, setSelected] = useState<CoffeeItem | null>(null);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-serif text-2xl font-bold text-primary">Happy Cafe</span>
          <div className="space-x-6 text-sm font-medium">
            <a href="#menu" className="hover:text-primary transition-colors">Menu</a>
            <a href="#team" className="hover:text-primary transition-colors">Team</a>
            <a href="#faq" className="hover:text-primary transition-colors">FAQ</a>
          </div>
        </div>
      </nav>

      <Hero3D />

      <section id="menu" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-accent mb-4">Our Classics</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">Every cup is a story waiting to be told. Tap any drink to explore its ingredients.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {coffees.map((coffee, i) => (
            <motion.div 
              key={coffee.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: (i % 4) * 0.1 }}
              onClick={() => setSelected(coffee)}
              className="group bg-card rounded-2xl overflow-hidden border border-border hover:shadow-xl hover:border-primary/30 transition-all cursor-pointer active:scale-[0.98]"
            >
              <div className="aspect-square bg-muted relative overflow-hidden">
                {getImageUrl(coffee.img) ? (
                  <img src={getImageUrl(coffee.img)} alt={coffee.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-muted-foreground italic bg-secondary/50">
                    <span className="font-serif text-2xl text-primary/40">{coffee.name[0]}</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-primary text-primary-foreground text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wide">
                  View Details
                </div>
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

      <section id="team" className="py-24 px-6 bg-secondary/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-accent mb-4">Meet the Artisans</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">The passion behind every pour.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {chefs.map((chef, i) => (
              <motion.div
                key={chef.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center group"
              >
                <div className="w-48 h-48 mx-auto rounded-full bg-muted overflow-hidden mb-6 border-4 border-background shadow-lg relative">
                  {getImageUrl(chef.img) ? (
                    <img src={getImageUrl(chef.img)} alt={chef.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-muted-foreground bg-primary/10">
                      <span className="font-serif text-4xl text-primary/40">{chef.name[0]}</span>
                    </div>
                  )}
                </div>
                <h3 className="font-serif font-bold text-xl">{chef.name}</h3>
                <p className="text-primary text-sm font-medium mb-3">{chef.title}</p>
                <p className="text-sm text-muted-foreground leading-relaxed px-4">{chef.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="py-24 px-6 max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-accent mb-4">Common Questions</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">Everything you need to know about Happy Cafe.</p>
        </div>
        
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="item-1">
            <AccordionTrigger className="text-lg font-serif">What are your opening hours?</AccordionTrigger>
            <AccordionContent className="text-muted-foreground text-base leading-relaxed">
              We are open everyday from 7:00 AM to 8:00 PM. Weekends we close at 9:00 PM. We believe great coffee should be available whenever you need it.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger className="text-lg font-serif">Do you offer vegan options?</AccordionTrigger>
            <AccordionContent className="text-muted-foreground text-base leading-relaxed">
              Yes! We offer oat, almond, and soy milk alternatives, alongside a variety of vegan pastries baked fresh daily in our kitchen.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger className="text-lg font-serif">Is there free WiFi?</AccordionTrigger>
            <AccordionContent className="text-muted-foreground text-base leading-relaxed">
              Absolutely. We provide high-speed complimentary WiFi for all our guests. We love seeing remote workers and students enjoying our space.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-4">
            <AccordionTrigger className="text-lg font-serif">Do you accept reservations?</AccordionTrigger>
            <AccordionContent className="text-muted-foreground text-base leading-relaxed">
              We operate on a first-come, first-served basis for small groups. For groups larger than 6, please contact us via WhatsApp ahead of time.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-5">
            <AccordionTrigger className="text-lg font-serif">Do you have a loyalty program?</AccordionTrigger>
            <AccordionContent className="text-muted-foreground text-base leading-relaxed">
              Yes, our Happy Beans program! Collect a stamp for every coffee. Your 10th coffee is on us, and you get a free pastry on your birthday.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-6">
            <AccordionTrigger className="text-lg font-serif">Do you offer catering or delivery?</AccordionTrigger>
            <AccordionContent className="text-muted-foreground text-base leading-relaxed">
              We offer office catering for local businesses, including fresh coffee boxes and pastry platters. For individual deliveries, find us on major delivery apps.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>

      <footer className="bg-accent text-accent-foreground py-16 px-6 border-t border-border/10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center relative z-10">
          <div className="mb-8 md:mb-0 text-center md:text-left">
            <h3 className="font-serif text-3xl font-bold mb-2 text-primary-foreground">Happy Cafe</h3>
            <p className="text-accent-foreground/70 text-sm">123 Coffee Lane, Brew District</p>
            <p className="text-accent-foreground/70 text-sm">Mon-Sun: 7am - 8pm</p>
          </div>
          
          <motion.a
            href="https://wa.me/918882765817"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-[#25D366] text-white px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-xl transition-all"
            animate={{ 
              boxShadow: ["0 0 0 0 rgba(37, 211, 102, 0.4)", "0 0 0 20px rgba(37, 211, 102, 0)"]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
            }}
          >
            Chat with us on WhatsApp
          </motion.a>
        </div>
      </footer>

      <ProductModal
        coffee={selected}
        imageUrl={selected ? getImageUrl(selected.img) : ''}
        onClose={() => setSelected(null)}
      />
    </div>
  );
}
