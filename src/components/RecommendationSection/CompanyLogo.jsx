function CompanyLogo({logo, idx}) {
  return (
    <div className="h-10 sm:h-12 transition">
      <img
        src={logo}
        alt={`Company logo ${idx}`}
        className="h-full object-contain transition grayscale hover:grayscale-0 cursor-pointer"
      />
    </div>
  );
}

export default CompanyLogo;
