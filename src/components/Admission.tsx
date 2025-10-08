import admissionIllustration from "@/assets/admission-illustration.png";

const Admission = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mb-12">
          <h2 className="text-4xl lg:text-5xl font-bold text-navy mb-6">
            A Legacy Of<br />Leading!
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Eduplus Consult is in partnership with different universities home and abroad....proffering world class solutions to your educational challenges.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Illustration */}
          <div className="flex justify-center lg:justify-start">
            <img 
              src={admissionIllustration} 
              alt="Admission illustration" 
              className="max-w-full h-auto w-full max-w-md"
            />
          </div>

          {/* Right Column - Admission Info */}
          <div className="bg-muted/30 rounded-2xl p-8 lg:p-12">
            <h3 className="text-3xl font-bold text-navy mb-4">
              Apply For Admission
            </h3>
            <p className="text-lg text-muted-foreground">
              Lets get you all set up so you can begin your path to university.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Admission;
