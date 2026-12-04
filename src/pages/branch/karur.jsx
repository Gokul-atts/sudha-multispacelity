import { MapPin, Phone, TestTubeDiagonal, ThumbsUp } from "lucide-react";
import Image, { getImageProps } from "next/image";
import Link from "next/link";
import hospitalBanner from "@/assets/karur/home-banner.png";
import mobileHospitalBanner from "@/assets/karur/mobile-home-banner.png";
import experienceIcon from "@/assets/home/cards/c1.svg";
import emergencyIcon from "@/assets/whysudha/emergency-call.svg";
import departmentsIcon from "@/assets/home/cards/c3.svg";
import patientBedsIcon from "@/assets/home/cards/c2.svg";
import cardiologyIcon from "@/assets/home/medical/cardiology.svg";
import orthopedicsIcon from "@/assets/home/medical/orthopaedics.svg";
import surgeryIcon from "@/assets/home/medical/surgery-room.svg";
import medicineIcon from "@/assets/home/medical/general-medicine.svg";
import neurologyIcon from "@/assets/home/medical/neurology.svg";
import urgentCareIcon from "@/assets/home/medical/emergency-care.svg";
import pulmonologyIcon from "@/assets/home/medical/pulmonology.svg";
import radiologyIcon from "@/assets/home/medical/diagnostic-radiology.svg";
import entIcon from "@/assets/home/medical/ent.svg";
import credibilityIcon from "@/assets/whysudha/1.svg";
import listeningIcon from "@/assets/whysudha/2.svg";
import affordabilityIcon from "@/assets/whysudha/3.svg";
import technologyIcon from "@/assets/whysudha/4.svg";
import followUpIcon from "@/assets/whysudha/5.svg";
import Accordion from "@/components/Accordion";
import FacilitySlider from "@/components/FacilitySlider";
import HospitalReviews from "@/components/HospitalReviews";
import KarurDoctors from "@/components/KarurDoctors";
import KarurReveal from "@/components/KarurReveal";
import styles from "./KarurStats.module.css";

const bannerAlt = "Exterior of Sudha Multispeciality Hospital in Karur";
const { props: desktopBanner } = getImageProps({
  src: hospitalBanner,
  alt: bannerAlt,
  loading: "eager",
  fetchPriority: "high",
  sizes: "(min-width: 1536px) 1480px, 100vw",
});
const { props: mobileBanner } = getImageProps({
  src: mobileHospitalBanner,
  alt: bannerAlt,
  sizes: "calc(100vw - 1.5rem)",
});

const karurStats = [
  { label: "Years of Sudha care", value: "40+", icon: experienceIcon },
  { label: "Emergency care", value: "24/7", icon: emergencyIcon },
  { label: "Departments", value: "15+", icon: departmentsIcon },
  { label: "Patient beds", value: "50+", icon: patientBedsIcon },
];

const karurDepartments = [
  { label: "Cardiology", icon: cardiologyIcon },
  { label: "Orthopedics", icon: orthopedicsIcon },
  { label: "General Surgery", icon: surgeryIcon },
  { label: "General Medicine", icon: medicineIcon },
  { label: "Neurology", icon: neurologyIcon },
  { label: "Emergency Care", icon: urgentCareIcon },
  { label: "Pulmonology", icon: pulmonologyIcon },
  { label: "Endocrinology", Icon: TestTubeDiagonal, isNew: true },
  { label: "Radiology", icon: radiologyIcon },
  { label: "ENT", icon: entIcon },
];

const careReasons = [
  {
    title: "Credibility",
    icon: credibilityIcon,
    description:
      "Sudha Hospitals brings more than 40 years of experience in caring for families to its new Karur branch.",
  },
  {
    title: "Listening that Cares",
    icon: listeningIcon,
    description:
      "Share your concerns, ask questions and talk through the next steps in your care with your doctor in Karur.",
  },
  {
    title: "Affordability",
    icon: affordabilityIcon,
    description:
      "Speak with our team about expected consultation and test costs so you can plan your visit.",
  },
  {
    title: "Cutting Edge Technology",
    icon: technologyIcon,
    description:
      "Diagnostic imaging in Karur helps your doctors assess your condition and discuss the next steps with you.",
  },
  {
    title: "Care Beyond Treatment",
    icon: followUpIcon,
    description:
      "Return to Karur for follow-up care. If you need advanced treatment in Erode, the team can help coordinate your referral.",
  },
];

const karurFaq = [
  {
    title: "How do I book an appointment at the Karur branch?",
    answer: (
      <>
        Use the{" "}
        <Link href="/contact-us" className="font-semibold text-[#2b3990] underline underline-offset-4">
          contact form
        </Link>{" "}
        or call the Karur branch at{" "}
        <a href="tel:+914324240200" className="font-semibold text-[#2b3990] underline underline-offset-4">
          04324-240200
        </a>
        . Mention Karur and the speciality you need when requesting your appointment.
      </>
    ),
  },
  {
    title: "Where is the Karur hospital?",
    answer:
      "The new branch is in Karur, Tamil Nadu. Contact the hospital team for the exact address and directions before you travel.",
  },
  {
    title: "Which specialities can I ask about at Karur?",
    answer: (
      <>
        See the{" "}
        <Link
          href="#departments"
          className="font-semibold text-[#2b3990] underline underline-offset-4"
        >
          specialities section
        </Link>{" "}
        for the current Karur departments. Check with the Karur team about
        consultant availability when booking.
      </>
    ),
  },
  {
    title: "What are the outpatient consultation hours in Karur?",
    answer:
      "Consultation hours vary by speciality and doctor. Call the hospital team to confirm an outpatient appointment time before visiting.",
  },
  {
    title: "Does the Karur branch offer 24/7 emergency care?",
    answer: "Yes. Emergency care is available 24 hours a day at the Karur branch.",
  },

].map(({ title, answer }) => ({
  title,
  content: <p className="text-base leading-relaxed text-slate-600">{answer}</p>,
}));

export default function Karur() {
  return (
    <main className="bg-[#f0f7fd] font-[family-name:var(--font-plus-jakarta)] text-slate-900">
      <section
        aria-labelledby="karur-banner-heading"
        className="relative mx-auto -mt-20 max-w-[96rem] px-3 sm:px-5 lg:px-7"
      >
        <div className="relative isolate flex flex-col overflow-hidden rounded-3xl bg-[#2b3990] xl:min-h-[clamp(32rem,48vw,45rem)] xl:justify-center">
          <div className="absolute inset-0 -z-10 w-full sm:relative sm:order-2 sm:z-auto sm:aspect-[1232/600] xl:absolute xl:order-none xl:-z-10 xl:aspect-auto">
            <picture>
              <source
                media="(max-width: 575px)"
                srcSet={mobileBanner.srcSet}
                sizes={mobileBanner.sizes}
                width={mobileBanner.width}
                height={mobileBanner.height}
              />
              <img
                {...desktopBanner}
                className="absolute inset-x-0 bottom-0 h-auto w-full object-cover object-right sm:h-full"
              />
            </picture>
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 hidden h-10 bg-gradient-to-b from-[#2b3990] to-transparent sm:block xl:hidden" />
          </div>

          <div className="w-full px-5 pb-[max(14rem,calc((100vw_-_1.5rem)*0.86))] pt-28 text-white sm:px-9 sm:pb-6 sm:pt-28 md:px-12 xl:pb-14 xl:pt-24">
            <div className="max-w-lg sm:max-w-[38rem] xl:max-w-[45%]">
              <KarurReveal as="p" onMount className="inline-flex max-w-full items-center gap-2 rounded-full bg-[#eef8ff] px-4 py-2 text-xs font-bold text-[#2b3990] sm:text-sm">
                <ThumbsUp aria-hidden="true" className="h-4 w-4 shrink-0 text-emerald-600" />
                Healthcare Excellence Made Affordable
              </KarurReveal>
              <KarurReveal
                as="h1"
                onMount
                delay={0.08}
                id="karur-banner-heading"
                className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl xl:text-5xl"
              >
                Sudha Multispeciality Hospital in Karur
              </KarurReveal>
              <KarurReveal as="p" onMount delay={0.16} className="mt-4 max-w-md text-base leading-relaxed text-white">
                Sudha specialist care, now close to home in Karur. See a
                specialist, get tests done and receive follow-up care, with
                the Sudha team in Erode ready for advanced treatment.
              </KarurReveal>
              <KarurReveal onMount delay={0.24} className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="tel:+914324240200"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 text-sm font-bold text-[#2b3990] transition-colors hover:bg-[#eef8ff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Phone aria-hidden="true" className="h-4 w-4" />
                  Call Sudha Hospitals
                </a>
                <span className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/70 px-4 text-sm font-semibold text-white">
                  <MapPin aria-hidden="true" className="h-4 w-4" />
                  Karur, Tamil Nadu
                </span>
              </KarurReveal>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Karur hospital at a glance" className="mx-auto max-w-[90rem] px-3 py-6 sm:px-5 sm:py-8 lg:px-7">
        <dl className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {karurStats.map(({ label, value, icon }, index) => (
            <KarurReveal
              delay={index * 0.06}
              key={label}
              className="relative flex min-h-[8.5rem] min-w-0 flex-col overflow-hidden rounded-2xl bg-white p-4 pb-12 sm:min-h-[10rem] sm:p-6 sm:pb-14"
            >
              <dt className="relative z-10 order-2 mt-1.5 text-sm font-bold leading-snug text-slate-900 sm:text-base">
                {label}
              </dt>
              <dd className="relative z-10 order-1 text-[clamp(1.75rem,4vw,3.25rem)] font-extrabold leading-none text-[#2b3990]">
                {value}
              </dd>
              <span aria-hidden="true" className={styles.notch + " absolute bottom-0 right-0 grid size-12 place-items-center sm:size-16"}>
                <Image src={icon} alt="" className="size-8 object-contain sm:size-10" />
              </span>
            </KarurReveal>
          ))}
        </dl>
      </section>

      <section id="departments" aria-labelledby="karur-departments-heading" className="bg-white">
        <div className="mx-auto max-w-[96rem] px-3 py-10 sm:px-5 sm:py-14 lg:px-7 lg:py-16">
          <KarurReveal className="mx-auto max-w-3xl text-center">
            <p className="inline-flex rounded-full bg-[#eef8ff] px-4 py-2 text-sm font-bold text-[#2b3990]">
              Our Departments
            </p>
            <h2
              id="karur-departments-heading"
              className="mt-4 text-2xl font-extrabold leading-snug text-slate-950 sm:text-3xl lg:text-3xl"
            >
              Healthcare Services at Sudha Multispeciality Hospital in Karur
            </h2>
          </KarurReveal>

          <ul className="mt-7 grid auto-rows-fr grid-cols-2 gap-3 sm:mt-9 sm:gap-4 lg:grid-cols-5 lg:gap-5">
            {karurDepartments.map(({ label, icon, Icon, isNew }, index) => (
              <KarurReveal
                as="li"
                delay={(index % 5) * 0.055}
                key={label}
                className="relative flex min-h-[7.75rem] min-w-0 flex-col items-center justify-center gap-2 rounded-2xl bg-[#eff3fd] px-3 py-5 text-center text-[#2b3990] sm:min-h-[9rem] sm:gap-3 sm:px-4"
              >
                {isNew && (
                  <span className="absolute right-2 top-2 rounded-full bg-[#b83a0b] px-2 py-0.5 text-[10px] font-bold uppercase text-white sm:right-3 sm:top-3 sm:text-xs">
                    New
                  </span>
                )}
                {icon ? (
                  <Image src={icon} alt="" className="size-9 object-contain sm:size-11" />
                ) : (
                  <Icon aria-hidden="true" className="size-9 sm:size-11" strokeWidth={1.35} />
                )}
                <span className="flex min-h-10 items-center justify-center text-sm font-bold leading-snug sm:text-base">
                  {label}
                </span>
              </KarurReveal>
            ))}
          </ul>
          <KarurReveal className="mt-7 text-center sm:mt-9">
            <Link
              href="/specialities"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#2b3990] px-6 py-2.5 text-sm font-bold text-[#2b3990] transition-colors hover:bg-[#2b3990] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b3990]"
            >
              View all specialities
            </Link>
          </KarurReveal>
        </div>
      </section>

      <KarurDoctors />

      <KarurReveal id="facilities" className="mx-auto max-w-[96rem] px-3 pb-16 pt-7 sm:px-5 sm:pb-20 lg:px-7">
        <FacilitySlider />
      </KarurReveal>
      <section
        id="why-choose-us"
        aria-labelledby="karur-why-heading"
        className="mx-auto max-w-[96rem] px-3 pb-10 sm:px-5 sm:pb-14 lg:px-7 lg:pb-16"
      >
        <div className="rounded-3xl bg-white px-4 py-8 sm:px-6 sm:py-10 lg:py-12">
          <KarurReveal className="mx-auto max-w-2xl text-center">
            <h2 id="karur-why-heading" className="text-2xl font-extrabold leading-tight text-slate-950 sm:text-3xl lg:text-4xl">
              <span className="block">Why Choose</span>
              Sudha Hospitals in <span className="text-[#2b3990]">Karur?</span>
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
              Providing comprehensive, compassionate treatment tailored to every
              patient&apos;s unique needs.
            </p>
          </KarurReveal>

          <ul className="mt-6 grid auto-rows-fr gap-4 sm:mt-8 sm:grid-cols-4 lg:grid-cols-5 lg:gap-5">
            {careReasons.map(({ title, description, icon }, index) => (
              <KarurReveal
                as="li"
                delay={index * 0.055}
                key={title}
                className={
                  "flex min-w-0 flex-col gap-3 rounded-2xl bg-[#eff3fd] p-5 sm:col-span-2 lg:col-span-1" +
                  (index === careReasons.length - 1 ? " sm:col-start-2 lg:col-start-auto" : "")
                }
              >
                <Image src={icon} alt="" className="size-11 object-contain" />
                <div className="mt-1">
                  <h3 className="text-base font-extrabold leading-snug text-slate-950">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
                </div>
              </KarurReveal>
            ))}
          </ul>
        </div>
      </section>
      <HospitalReviews isKarur />

      <section
        id="faq"
        aria-labelledby="karur-faq-heading"
        className="border-t border-[#dce5f0] bg-[#f0f7fd]"
      >
        <KarurReveal className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <h2
            id="karur-faq-heading"
            className="mb-8 text-center text-3xl font-extrabold leading-tight tracking-tight sm:mb-10 sm:text-4xl"
          >
            Frequently Asked Questions
          </h2>
          <Accordion accordionData={karurFaq} />
        </KarurReveal>
      </section>
    </main>
  );
}
