function VenueCard({ venue }) {
  return (
    <article className="venue-card">
      <h4 className="venue-card__title">{venue.name}</h4>
      {venue.rating && (
        <p className="venue-card__rating">{venue.rating}</p>
      )}
      {venue.description && (
        <p className="venue-card__desc">{venue.description}</p>
      )}
      {venue.address && (
        <p className="venue-card__address">{venue.address}</p>
      )}
    </article>
  );
}

function GroupBlock({ group }) {
  if (group.type === 'venues' && group.venues) {
    return (
      <div className="region-group">
        <h3 className="region-group__title">{group.title}</h3>
        <div className="venue-grid">
          {group.venues.map((v) => (
            <VenueCard key={`${group.title}-${v.name}`} venue={v} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="region-group">
      <h3 className="region-group__title">{group.title}</h3>
      <ul className="region-list">
        {group.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function RegionBanner({ region }) {
  if (!region.banner) return null;
  return (
    <div className="region-banner" aria-hidden="false">
      <img
        className="region-banner__img"
        src={region.banner.src}
        alt={region.banner.alt || region.title}
        loading="lazy"
      />
      <div className="region-banner__overlay">
        <h2 id={`${region.id}-heading`} className="region-banner__title">
          {region.title}
        </h2>
        {region.subtitle && (
          <p className="region-banner__subtitle">{region.subtitle}</p>
        )}
      </div>
      {region.banner.credit && (
        <p className="region-banner__credit">{region.banner.credit}</p>
      )}
    </div>
  );
}

function RegionGallery({ gallery }) {
  if (!gallery || gallery.length === 0) return null;
  return (
    <div className="region-gallery">
      {gallery.map((photo) => (
        <figure className="region-gallery__item" key={photo.src}>
          <img
            className="region-gallery__img"
            src={photo.src}
            alt={photo.alt || photo.caption || ''}
            loading="lazy"
          />
          {photo.caption && (
            <figcaption className="region-gallery__caption">
              {photo.caption}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}

export default function RegionSection({ region }) {
  return (
    <section
      className="region-section"
      id={region.id}
      aria-labelledby={`${region.id}-heading`}
    >
      <RegionBanner region={region} />
      {!region.banner && (
        <div className="region-section__header">
          <h2 id={`${region.id}-heading`} className="region-section__title">
            {region.title}
          </h2>
          {region.subtitle && (
            <p className="region-section__subtitle">{region.subtitle}</p>
          )}
        </div>
      )}
      <div className="region-section__body">
        <RegionGallery gallery={region.gallery} />
        {region.groups.map((g) => (
          <GroupBlock key={`${region.id}-${g.title}`} group={g} />
        ))}
      </div>
    </section>
  );
}
