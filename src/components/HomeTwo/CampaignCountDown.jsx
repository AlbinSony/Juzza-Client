
export default function CampaignCountDown({ className }) {

  return (
    <div>
      <div className={`w-full lg:h-fit ${className || ""}`}>
        <div className="container-x mx-auto h-full ">
          <div className="items-center h-full">
            <div
              data-aos="fade-right"
              className="campaign-countdown md:h-[400px] w-full mb-5 lg:mb-0"
              style={{
                background: `url(${
                  import.meta.env.VITE_PUBLIC_URL
                }/assets/images/banners/baner.jpg) no-repeat`,
                backgroundSize: "cover",
              }}
            >
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
