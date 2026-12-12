import { Link } from "react-router-dom";
import BrandButton from "../../components/common/BrandButton";
import FeatureCard from "../../components/customer/FeatureCard";
import ProductCard from "../../components/customer/ProductCard";
import ScoopCursor from "../../components/customer/ScoopCursor";
import { useCommerce } from "../../context/useCommerce";
import customScoop from "../../assets/custom-scoop-bowl.png";
import featureCake from "../../assets/cake-pistachio-rose.png";
import storyIngredient from "../../assets/tender-coconut.png";

const signatureIds = ["tender-coconut", "sitaphal", "jackfruit", "lychee-rose"];
const categories = [
  {
    label: "Nature’s harvest",
    detail: "Fruit, perfected.",
    tone: "lavender",
    icon: "bi-flower1",
  },
  {
    label: "The classics",
    detail: "Comfort, reimagined.",
    tone: "pink",
    icon: "bi-stars",
  },
  {
    label: "The indulgent edit",
    detail: "For slow, sweet moments.",
    tone: "gold",
    icon: "bi-heart-fill",
  },
];

function HomePage() {
  const { products } = useCommerce();
  const signatureProducts = signatureIds
    .map((id) => products.find((product) => product.id === id))
    .filter(Boolean);
  return (
    <main className="home-page">
      <ScoopCursor />
      <section className="phase-hero container-fluid px-4 px-lg-5">
        <div className="hero-copy">
          <p className="eyebrow">ARTISAN ICE CREAM CO.</p>
          <h1>
            Indulge in the <em>art</em> of ice cream.
          </h1>
          <p className="hero-description">
            A refined collection of handcrafted flavours, churned slowly and
            made to turn everyday moments into something deliciously memorable.
          </p>
          <div className="hero-actions">
            <BrandButton to="/shop">
              Explore the collection <i className="bi bi-arrow-up-right" />
            </BrandButton>
            <Link className="text-link" to="/about">
              Discover our story <i className="bi bi-arrow-right" />
            </Link>
          </div>
          <div className="hero-note">
            <span className="note-line" /> Small-batch. Thoughtfully made.
          </div>
          <div className="hero-trust">
            <span>
              <i className="bi bi-flower1" /> Real ingredients
            </span>
            <span>
              <i className="bi bi-snow2" /> Chilled with care
            </span>
            <span>
              <i className="bi bi-heart" /> Made for moments
            </span>
          </div>
        </div>
        <div
          className="hero-art"
          aria-label="Decorative ice cream illustration"
          role="img"
        >
          <div className="sun-disc" />
          <div className="scoop scoop-pistachio" />
          <div className="scoop scoop-strawberry" />
          <div className="scoop scoop-vanilla" />
          <div className="waffle-cone" />
          <div className="sprinkle sprinkle-one" />
          <div className="sprinkle sprinkle-two" />
          <div className="sprinkle sprinkle-three" />
          <div className="hero-flavour-card">
            <i className="bi bi-stars" />
            <span>Today’s little luxury</span>
            <strong>Pistachio Royale</strong>
            <small>Roasted pistachio · a little regal</small>
          </div>
        </div>
      </section>
      <section className="signature-section container-fluid px-4 px-lg-5">
        <div className="section-heading">
          <div>
            <span className="section-kicker">01 / NATURE’S HARVEST</span>
            <h2>
              Meet the flavours of <em>nature.</em>
            </h2>
          </div>
          <Link className="text-link" to="/shop">
            View all flavours <i className="bi bi-arrow-right" />
          </Link>
        </div>
        <div className="product-grid">
          {signatureProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
      <section className="category-section container-fluid px-4 px-lg-5">
        <div className="section-heading">
          <div>
            <span className="section-kicker">02 / FIND YOUR FLAVOUR</span>
            <h2>
              Something for every <em>mood.</em>
            </h2>
          </div>
        </div>
        <div className="category-grid">
          {categories.map((category) => (
            <Link
              to="/shop"
              className={`category-card category-${category.tone}`}
              key={category.label}
            >
              <i className={`bi ${category.icon}`} />
              <span>{category.label}</span>
              <small>{category.detail}</small>
              <b>
                <i className="bi bi-arrow-up-right" />
              </b>
            </Link>
          ))}
        </div>
      </section>
      <section className="custom-callout container-fluid px-4 px-lg-5">
        <div className="custom-copy">
          <span className="section-kicker">03 / YOUR PERFECT SCOOP</span>
          <h2>
            A little luxury, <em>made by you.</em>
          </h2>
          <p>
            Build your dream tub from the first creamy spoonful to the final
            flourish.
          </p>
          <div className="custom-steps">
            <div>
              <b>01</b>
              <span>Choose your base</span>
              <small>Vanilla · Chocolate · Fruit</small>
            </div>
            <div>
              <b>02</b>
              <span>Add a swirl</span>
              <small>Caramel · Berry · Fudge</small>
            </div>
            <div>
              <b>03</b>
              <span>Finish beautifully</span>
              <small>Crunch · Petals · Sauce</small>
            </div>
          </div>
          <BrandButton to="/customize">
            Start creating <i className="bi bi-arrow-up-right" />
          </BrandButton>
        </div>
        <div className="custom-image">
          <div className="custom-image-frame">
            <img
              src={customScoop}
              alt="Four colorful Creamora ice cream scoops in a ceramic bowl"
            />
          </div>
          <span className="custom-image-note">
            YOUR
            <br />
            <em>signature</em>
            <br />
            scoop
          </span>
        </div>
      </section>
      <section className="cake-feature container-fluid px-4 px-lg-5">
        <div className="cake-image">
          <div className="cake-image-frame">
            <img
              src={featureCake}
              alt="Creamora pistachio rose ice cream cake"
            />
            <span>
              CELEBRATE
              <br />
              <em>beautifully</em>
            </span>
          </div>
        </div>
        <div className="cake-copy">
          <span className="section-kicker">04 / CELEBRATE SWEETLY</span>
          <h2>
            Make it a <em>cake</em> occasion.
          </h2>
          <p>
            From intimate dinners to big milestones, every cake is layered for
            the moment.
          </p>
          <div className="cake-highlights">
            <div>
              <i className="bi bi-layers" />
              <span>Layered slowly</span>
              <small>Ice cream, cream and crumb</small>
            </div>
            <div>
              <i className="bi bi-pencil-heart" />
              <span>Made personal</span>
              <small>Add your celebration message</small>
            </div>
          </div>
          <Link className="text-link" to="/cakes">
            Explore ice cream cakes <i className="bi bi-arrow-right" />
          </Link>
        </div>
      </section>
      <section className="story-band container-fluid px-4 px-lg-5">
        <div className="story-copy">
          <span className="section-kicker">05 / OUR STORY</span>
          <h2>
            Made slowly.
            <br />
            <em>Loved deeply.</em>
          </h2>
          <p>
            Creamora began with a simple belief: the best things in life deserve
            a little more time.
          </p>
          <div className="story-facts">
            <div>
              <strong>01</strong>
              <span>Small batches</span>
              <small>Churned with patience</small>
            </div>
            <div>
              <strong>02</strong>
              <span>Real ingredients</span>
              <small>Chosen with care</small>
            </div>
            <div>
              <strong>03</strong>
              <span>Pure indulgence</span>
              <small>Made to be remembered</small>
            </div>
          </div>
          <Link className="text-link" to="/about">
            Read our story <i className="bi bi-arrow-right" />
          </Link>
        </div>
        <div className="story-seal">
          <div className="story-image-frame">
            <img
              src={storyIngredient}
              alt="Tender coconut ice cream made with natural ingredients"
            />
          </div>
          <div className="seal-copy">
            CHURNED
            <br />
            WITH
            <br />
            CARE
          </div>
        </div>
      </section>
      <section className="foundation-section container-fluid px-4 px-lg-5">
        <div className="section-heading">
          <div>
            <span className="section-kicker">06 / THE CREAMORA PROMISE</span>
            <h2>
              Good ingredients.
              <br />
              <em>Good energy.</em>
            </h2>
          </div>
        </div>
        <div className="foundation-grid">
          <FeatureCard
            number="01"
            icon="stars"
            tone="pink"
            title={
              <>
                Thoughtfully
                <br />
                crafted
              </>
            }
            description="Premium ingredients, patiently churned."
          />
          <FeatureCard
            number="02"
            icon="flower1"
            tone="green"
            title={
              <>
                Freshly
                <br />
                indulgent
              </>
            }
            description="Made in small batches for peak delight."
          />
          <FeatureCard
            number="03"
            icon="box-seam"
            tone="gold"
            title={
              <>
                Delivered
                <br />
                with care
              </>
            }
            description="Little luxuries, arriving at your door."
          />
        </div>
      </section>
      <section className="testimonial-section container-fluid px-4 px-lg-5">
        <span className="section-kicker">07 / KIND WORDS</span>
        <blockquote>
          “The kind of ice cream that makes you close your eyes on the first
          bite.”
        </blockquote>
        <p>— Rhea M., Creamora regular</p>
      </section>
      <section className="promise-section container-fluid px-4 px-lg-5">
        <div className="promise-heading">
          <span className="section-kicker">08 / THE CREAMORA PROMISE</span>
          <h2>Made slowly.<br /><em>Enjoyed fully.</em></h2>
          <p>Every detail is considered, from the first churn to the moment your spoon finds the perfect bite.</p>
        </div>
        <div className="promise-grid">
          <article><i className="bi bi-stars" /><span>Churned slowly</span><small>Small-batch texture with time for every flavour to shine.</small></article>
          <article><i className="bi bi-snow2" /><span>Chilled with care</span><small>Packed thoughtfully so your scoops arrive just right.</small></article>
          <article><i className="bi bi-balloon-heart" /><span>Made for moments</span><small>Beautiful flavours for everyday treats and big celebrations.</small></article>
        </div>
      </section>
    </main>
  );
}

export default HomePage;
