import "./CustomerTestimonials.css";

const testimonials = [
    {
        name: "Priya Sharma",
        location: "Mumbai, India",
        rating: "★★★★★",
        review: "Absolutely beautiful jewellery! The design is elegant, the finishing is perfect and the packaging feels truly luxurious.",
    },
    {
        name: "Ananya Mehta",
        location: "Pune, India",
        rating: "★★★★★",
        review: "I loved the necklace I purchased. The craftsmanship and attention to detail are wonderful. Definitely worth it!",
    },
    {
    name: "Riya Kapoor",
    location: "Delhi, India",
    rating: "★★★★★",
    review:
      "A beautiful shopping experience from start to finish. The collection is timeless and perfect for special occasions.",
  },
];
const CustomerTestimonials = () => {
    return (
        <section className="testimonials">
            <div className="testimonials-heading">
                <p>LOVE FROM OUR CUSTOMER</p>
                <h2>Words of Elegance</h2>
                <span>Stories that make us shine.</span>
            </div>
            <div className="testimonial-grid">
                {testimonials.map((item,index) =>(
                    <div className="testimonial-card" key={index}>
                        <div className="testimonial-stars">
                            {item.rating}
                        </div>
                        <p className="testimonial-review">
                            "{item.review}"
                        </p>
                        <div className="testimonial-divider"></div>
                        <h3>{item.name}</h3>
                        <span className="testimonial-location">
                            {item.location}
                        </span>
                        </div>

                ))}
            </div>
        </section>
    );
};
export default CustomerTestimonials;