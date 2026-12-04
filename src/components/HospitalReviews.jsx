import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import reviewImage from "@/assets/home/review-patient.svg";
import InfiniteMovingReviews from "@/components/InfiniteMovingReviews";
import KarurReveal from "@/components/KarurReveal";

const reviews = [
  {
    quote:
      "My grandfather had cardiac issue. Met Dr. RAJASEKAR sir. Post ECG without creating any panic he suggested Angio and Stent placement. All done with complete care. Hearty thanks to Dr. RAJASEKAR sir from our family. He is so calm and understands patients and the BEST THING IS HE LISTENS TO WHAT A PATIENT speaks, questions and responds so groundly. I haven't seen Doctors explaining that much calm n composed. To me if it's for CARDIO the only option is Dr. RAJASEKAR sir. The hospital facilities also noteworthy. The way all staffs especially nurses and supporting staffs from insurance team are all polite and good enough and supporting. Again a thanks to Dr. RAJASEKAR sir.",
    name: "Saravana Kumar R D",
    title: "Patient",
  },
  {
    quote:
      "My grandmother named kamalam has been affected by cancer and she get treatment in the sudha multi-speciality hospital really the hospital management very neet and co operative we need to thank dr sugashwaran sir and preetha mam they help us to make this operation succesfull and they supported us financially thank you for the service provided by the sudha hospital management thank you for all the service we are great ful to sudha hospital management and doctors and nurses",
    name: "Suganya Sreejith",
    title: "Patient",
  },
  {
    quote:
      "இங்கு சிறப்பாக மருத்துவம் பார்க்கிறார்கள். அனைத்து வகையான நோய்களுக்கும் இங்கே மருத்துவம் பார்க்கிறார்கள். செலவுதான் மிகவும் அதிகம். ஆனாலும் நோயாளிகளை நன்கு கவனிக்கிறார்கள். இங்கேயே செயற்கை கருத்தரிப்பு மையமும் உள்ளது. எனது உறவினருக்கு கூட இங்கு செயற்கை கருத்தரிப்பு மூலம் இரு அழகான குழந்தை பிறந்தது.",
    name: "Karthi Keyan",
    title: "Patient",
  },
  {
    quote:
      "I got admitted in 4th floor....Dr.Mohan sir neuro surgeon, Dr. Janarthanan sir ortho surgeon and Dr. Gnanasekaran sir plastic surgeon - Thanks for the best treatment provided... Special thanks for all the sisters who took care of me very well... Good hospitality... Even the housekeeping staffs were so good...",
    name: "Priya Karthi",
    title: "Patient",
  },
  {
    quote:
      "We had a very positive experience at Sudha Hospital, Erode. The staff, nurses, and doctor were polite, supportive, and guided us well throughout the recovery process. The ward was clean and comfortable, and the food provided was hygienic and satisfactory. The only minor disappointment was the tea, which could be improved. Overall, everything else was excellent and we are grateful for the care received.",
    name: "Periyasami Palanisamy",
    title: "Patient",
  },
  {
    quote:
      "ஈரோடு மாவட்டத்தில் அனைத்து விதமான நோய்களுக்கும் மிகத் துல்லியமான மருத்துவம் வேண்டுமெனில் சுதா மருத்துவமனையை அணுகவும்",
    name: "Kumar Agni",
    title: "Patient",
  },
  {
    quote:
      "I had a very positive experience at this hospital, especially in the emergency ward. The response time was incredibly fast, which was a huge relief during a stressful situation. I want to specifically commend Dr. Rajasekar for his kind and caring approach. He made a difficult time much easier to manage.",
    name: "Sai Tayanand",
    title: "Patient",
  },
  {
    quote:
      "Good service and good hospitality shown during treatment and surgery. Myself very thankful to Doctor Mr. Gopinath personally taking care of each patient and medical advise given to each patient. Such gem and thanks to wonderful personality.☺️☺️☺️",
    name: "Vignesh M",
    title: "Patient",
  },
  {
    quote:
      "Good care by the nurses provided... thanks tp Dr. vikram sir for the utmost treatment given... overall recommended.",
    name: "T.shanthi T.shanthi",
    title: "Patient",
  },
  {
    quote:
      "Hospitality and treatment is excellent. Hospital staff is very polite. Doctors are explaining the treatment step by step. Dr.Vikramraj Consultant Neurologist is well experienced.The nurses were taking good care of us.They were being polite and were clearing the doubts .The overall experience was excellent",
    name: "Mayukha",
    title: "Patient",
  },
];

export default function HospitalReviews({ isKarur = false }) {
  const Intro = isKarur ? KarurReveal : "div";

  return (
    <section id={isKarur ? "testimonials" : undefined} aria-label="Sudha Hospitals reviews" className="mb-m">
      <div className="mx-auto h-full max-w-7xl rounded-[30px] bg-white px-4 py-16 mb-p-5 sm:px-6 lg:px-8">
        <Intro className="flex flex-wrap">
          <div className="w-full text-center md:w-1/2">
            <Image src={reviewImage} alt="Sudha Hospitals patient care" className="w-[80%] text-left mb-img" />
          </div>
          <div className="flex w-full items-center md:w-1/2">
            <div>
              {isKarur ? (
                <>
                  <p className="mt-4 inline-flex rounded-full bg-[#eef8ff] px-4 py-2 text-sm font-bold text-[#2b3990] md:mt-0">
                    Stories of Trust &amp; Care
                  </p>
                  <h2 className="mt-4 max-w-xl text-xl font-extrabold leading-relaxed text-slate-950 sm:text-2xl">
                    Every Experience Reflects Our Commitment To Compassionate And Quality Healthcare.
                  </h2>
                  <p className="mt-2 text-sm text-slate-600">Reviews from Sudha Hospitals, Erode.</p>
                </>
              ) : (
                <h3 className="text-[30px] mb-mt-2">
                  Testimonials of Trust From <br /> Those We&apos;ve Served.
                </h3>
              )}
              <a className="btn-diagonal mt-5" href={isKarur ? "tel:+914324240200" : "tel:04242454545"}>
                Book {isKarur ? "an" : "your"} Appointment <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </Intro>

        <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-md antialiased">
          <InfiniteMovingReviews items={reviews} direction="left" speed="slow" />
        </div>
      </div>
    </section>
  );
}
