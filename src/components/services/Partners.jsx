import React, { useEffect, useRef } from "react";

const Partners = () => {
  const partners = [
    {
      image: "images/media/nandos-4-768x457.png",
      className: "br-name",
    },
    {
      image: "images/media/panarottis.png",
      className: "br-name font-recoleta",
    },
    {
      image: "images/media/romans-4-768x457.png",
      className: "br-name",
    },
    {
      image: "images/media/rubis_partner_banner-768x457.png",
      className: "br-name",
    },
    {
      image: "images/media/simplyasia-5-300x178.png",
      className: "br-name",
    },
    {
      image: "images/media/steers-768x457.png",
      className: "br-name",
    },
    {
      image: "images/media/vida-5-768x457.png",
      className: "br-name",
    },
    {
      image: "images/media/yalelo-768x457.png",
      className: "br-name",
    },
    {
      image: "images/media/zambeef-768x457.png",
      className: "br-name",
    },
  ];
  const scrollContainerRef = useRef(null);

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    const scrollWidth = scrollContainer.scrollWidth;
    const containerWidth = scrollContainer.offsetWidth;

    const scroll = () => {
      if (scrollContainer.scrollLeft >= scrollWidth - containerWidth) {
        scrollContainer.scrollLeft = 0;
      } else {
        scrollContainer.scrollLeft += 1;
      }
    };

    const scrollInterval = setInterval(scroll, 20); // Adjust the speed by changing the interval time

    return () => clearInterval(scrollInterval);
  }, []);
  return (
    <div
      ref={scrollContainerRef}
      style={{
        display: "flex",
        overflow: "hidden", // Hide the scrollbar
        padding: "10px 0", // Optional: adds top and bottom padding
      }}
    >
      <div
        style={{
          display: "flex",
          animation: "scroll 9s linear infinite", // Infinite scrolling effect
        }}
      >
        {partners.map((partner, index) => (
          <div
            key={index}
            className={partner.className}
            style={{
              marginRight: "5px", // Adds 5px space between logos
              flexShrink: 0, // Prevents logos from shrinking
            }}
          >
            {/* Replace with actual logos if available */}
            <img
              src={partner.image} // Replace with actual logo URLs
              alt={partner.image}
              style={{
                maxHeight: "100px",
                objectFit: "contain",
              }}
            />
          </div>
        ))}
        {/* Repeat the partners for continuous looping effect */}
        {partners.map((partner, index) => (
          <div
            key={`repeat-${index}`}
            className={partner.className}
            style={{
              marginRight: "5px", // Adds 5px space between logos
              flexShrink: 0, // Prevents logos from shrinking
            }}
          >
            <img
              src={partner.image} // Replace with actual logo URLs
              alt={partner.image}
              style={{
                maxHeight: "100px",
                objectFit: "contain",
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Partners;
