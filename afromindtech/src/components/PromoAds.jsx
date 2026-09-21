const advertisements = [
  {
    id: 1,
    image: "/images/ads/ad-1.jpeg",
    glow: "pink",
    alt: "Afromind Tech advertisement 1",
  },
  {
    id: 2,
    image: "/images/ads/ad-2.jpeg",
    glow: "yellow",
    alt: "Afromind Tech advertisement 2",
  },
  {
    id: 3,
    image: "/images/ads/ad-3.jpeg",
    glow: "blue",
    alt: "Afromind Tech advertisement 3",
  },
  {
    id: 4,
    image: "/images/ads/ad-4.jpeg",
    glow: "red",
    alt: "Afromind Tech advertisement 4",
  },
];

export default function PromoAds() {
  return (
    <section className="promo-ads">

      <div className="promo-ads-grid">

        {advertisements.map((ad) => (
          <div
            key={ad.id}
            className={`promo-card promo-${ad.glow}`}
          >
            <img
              src={ad.image}
              alt={ad.alt}
              className="promo-image"
            />
          </div>
        ))}

      </div>

    </section>
  );
}