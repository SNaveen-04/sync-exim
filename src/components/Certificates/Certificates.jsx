import iec from "../../assets/certificates/certificate_of_iec.png";
import msme from "../../assets/certificates/msme_sync_exim_2026.png";
import gst from "../../assets/certificates/GST_certificate.png";
import apeda from "../../assets/certificates/apeda_certificate.png";
import fssai from "../../assets/certificates/central_fssai.png";

const certificates = [
  { title: "IEC Certificate", image: iec },
  { title: "MSME (Udyam) Registration", image: msme },
  { title: "GST Certificate", image: gst },
  { title: "APEDA Certificate", image: apeda },
  { title: "FSSAI Central License", image: fssai },
];

const Certificates = () => {
  return (
    <div className="container mx-auto px-4 pb-8 pt-5">
      <h2 className="uppercase text-[#273296] py-5 text-4xl md:text-5xl text-center !font-bold">
        Certificates
      </h2>

      <div className="mt-3 flex flex-wrap gap-8 justify-center">
        {certificates.map(({ title, image }) => (
          <figure
            key={title}
            className="w-full max-w-lg md:w-[calc((100%-2rem)/2)] lg:w-[calc((100%-4rem)/3)]"
          >
            <figcaption className="text-xl font-semibold mb-4 text-center">
              {title}
            </figcaption>
            <a
              href={image}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open full-size ${title} in a new tab`}
              className="block border rounded-lg overflow-hidden shadow-lg cursor-zoom-in"
            >
              <img src={image} alt={title} className="w-full h-auto" />
            </a>
          </figure>
        ))}
      </div>
    </div>
  );
};

export default Certificates;
