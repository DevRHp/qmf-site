import telescopica from "@/assets/telescopica.jpg";
import sanfonada from "@/assets/sanfonada.jpg";
import cacamba from "@/assets/cacamba.jpg";
import transportador from "@/assets/transportador.jpg";
import roloCortina from "@/assets/rolo-cortina.jpg";
import esteiraAluminio from "@/assets/esteira-aluminio.jpg";
import raspador from "@/assets/raspador.jpg";

const products = [
  { title: "Proteções Telescópicas", image: telescopica },
  { title: "Proteções Sanfonadas", image: sanfonada },
  { title: "Caçambas para Cavacos", image: cacamba },
  { title: "Transportador de Cavaco", image: transportador },
  { title: "Rolo Cortina", image: roloCortina },
  { title: "Esteira de Alumínio", image: esteiraAluminio },
  { title: "Raspadores para Barramento", image: raspador },
];

const ProductsSection = () => {
  return (
    <section id="produtos" className="py-20 md:py-28 section-gradient">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
            Nossos <span className="text-gradient">Produtos</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg max-w-2xl mx-auto">
            Soluções completas em proteções industriais para máquinas
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {products.map((product) => (
            <div
              key={product.title}
              className="bg-card rounded-xl overflow-hidden border border-border hover:border-primary/40 hover:shadow-lg transition-all group"
            >
              <div className="overflow-hidden bg-secondary">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-auto group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
