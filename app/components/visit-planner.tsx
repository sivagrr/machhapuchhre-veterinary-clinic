"use client";

import { useState } from "react";
import Image from "next/image";
import NepaliDate from "nepali-date-converter";

type Draft = { animal: string; count: string; topic: string; date: string; time: string; notes: string };
const emptyDraft: Draft = { animal: "", count: "1", topic: "", date: "", time: "", notes: "" };
const animals = [
  { name: "Dog", nepali: "कुकुर", image: "/animals/Happy Cartoon Dog on Grass.png" },
  { name: "Cat", nepali: "बिरालो", image: "/animals/Friendly Cat with Paw-Print Collar.png" },
  { name: "Bird", nepali: "चरा", image: "/animals/Green Parrot Perched on Leafy Branch.png" },
  { name: "Cow", nepali: "गाई", image: "/animals/Friendly Holstein Cow on Green Pasture.png" },
  { name: "Buffalo", nepali: "भैंसी", image: "/animals/Cheerful Buffalo with Green Collar.png" },
  { name: "Goat", nepali: "बाख्रा", image: "/animals/Cute Green-Style Goat Illustration.png" },
  { name: "Rabbit", nepali: "खरायो", image: "/animals/Cute White Rabbit in Green Meadow.png" },
  { name: "Fish", nepali: "माछा", image: "/animals/Cheerful Koi Fish Underwater Scene.png" },
  { name: "Other", nepali: "अन्य", image: "" },
];
const petTopics = [
  "General concern", "Routine checkup", "Vaccination question", "Not eating or drinking",
  "Vomiting or diarrhoea", "Skin or coat", "Eyes or ears", "Teeth or mouth",
  "Limping or movement", "Injury", "Behaviour change", "Parasite question", "Other",
];
const birdTopics = [
  "General concern", "Routine checkup", "Not eating or drinking", "Feathers or skin",
  "Breathing concern", "Injury", "Behaviour change", "Egg laying question",
  "Parasite question", "Other",
];
const farmTopics = [
  "General concern", "Preventive care", "Not eating or drinking", "Movement or injury",
  "Digestive concern", "Pregnancy or birth", "Milk or udder concern", "Parasite question",
  "Herd health", "Farm visit question", "Other",
];
const times = ["Morning", "Midday", "Afternoon", "Evening"];
const steps = ["Animal", "Reason", "When", "Review"];

type BsParts = { year: string; month: string; day: string };
const emptyBs: BsParts = { year: "", month: "", day: "" };

function fromAd(ad: string): { parts: BsParts; label: string } | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(ad)) return null;
  const [year, month, day] = ad.split("-").map(Number);
  try {
    const converted = new NepaliDate(new Date(year, month - 1, day));
    return {
      parts: { year: String(converted.getYear()), month: String(converted.getMonth() + 1), day: String(converted.getDate()) },
      label: converted.format("DD MMMM YYYY"),
    };
  } catch { return null; }
}

function fromBs(parts: BsParts): string | null {
  const year = Number(parts.year);
  const month = Number(parts.month);
  const day = Number(parts.day);
  if (!parts.year || !parts.month || !parts.day || month < 1 || month > 12 || day < 1 || day > 32) return null;
  try {
    const converted = new NepaliDate(year, month - 1, day);
    if (converted.getYear() !== year || converted.getMonth() !== month - 1 || converted.getDate() !== day) return null;
    const ad = converted.getAD();
    return `${ad.year}-${String(ad.month + 1).padStart(2, "0")}-${String(ad.date).padStart(2, "0")}`;
  } catch { return null; }
}

export default function VisitPlanner() {
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [error, setError] = useState("");
  const [calendar, setCalendar] = useState<"AD" | "BS">("AD");
  const [bsParts, setBsParts] = useState<BsParts>(emptyBs);
  const isFarmAnimal = ["Cow", "Buffalo", "Goat"].includes(draft.animal);
  const topics = isFarmAnimal ? farmTopics : draft.animal === "Bird" ? birdTopics : petTopics;

  function update(field: keyof Draft, value: string) {
    setDraft((current) => ({ ...current, [field]: value }));
    setError("");
  }

  function next() {
    if (step === 2) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const selected = new Date(`${draft.date}T00:00:00`);
      if (!draft.date || Number.isNaN(selected.getTime()) || selected < today) {
        setError("Choose today or a future date.");
        return;
      }
      if (!draft.time) {
        setError("Choose a preferred time of day.");
        return;
      }
    }
    setError("");
    setStep((current) => Math.min(current + 1, 3));
  }

  function reset() {
    setDraft(emptyDraft);
    setBsParts(emptyBs);
    setCalendar("AD");
    setStep(0);
    setError("");
  }

  function changeCalendar(value: "AD" | "BS") {
    if (value === "BS" && draft.date) setBsParts(fromAd(draft.date)?.parts ?? emptyBs);
    setCalendar(value);
    setError("");
  }

  function changeBsPart(field: keyof BsParts, value: string) {
    const next = { ...bsParts, [field]: value };
    setBsParts(next);
    setDraft((current) => ({ ...current, date: fromBs(next) ?? "" }));
    setError("");
  }

  return <div className="visit-flow">
    <div className="visit-step-tabs" aria-label="Visit plan steps">{steps.map((name, index) => <span className={index === step ? "is-current" : index < step ? "is-done" : ""} key={name}><small>{index + 1}</small>{name}</span>)}</div>
    <div className="visit-flow-progress"><span>Step {step + 1} of 4</span><strong>{steps[step]}</strong></div>
    <div className="visit-flow-track" role="progressbar" aria-label="Visit plan progress" aria-valuemin={1} aria-valuemax={4} aria-valuenow={step + 1}><span style={{ width: `${(step + 1) * 25}%` }} /></div>

    {step === 0 && <section className="visit-flow-step" aria-labelledby="animal-step-heading"><p className="visit-flow-kicker">01 / THE ANIMAL</p><h3 id="animal-step-heading">Which animal?</h3><p>Choose the animal you want to discuss.</p><div className="visit-choice-grid animal-choices">{animals.map((animal) => <button key={animal.name} type="button" aria-pressed={draft.animal === animal.name} onClick={() => { setDraft((current) => ({ ...current, animal: animal.name, topic: "" })); setError(""); }}><span className="choice-mark" aria-hidden="true">{animal.image ? <Image src={animal.image} alt="" width={48} height={48} /> : "✚"}</span><span className="choice-name"><strong>{animal.name}</strong><small lang="ne">{animal.nepali}</small></span></button>)}</div><div className="visit-count"><strong>How many animals?</strong><div role="group" aria-label="Number of animals">{["1", "2", "5", "10+"].map((count) => <button key={count} type="button" aria-pressed={draft.count === count} onClick={() => update("count", count)}>{count}</button>)}<label><span className="visually-hidden">Other number of animals</span><input type="number" min="1" max="999" inputMode="numeric" placeholder="Other" value={! ["1", "2", "5", "10+"].includes(draft.count) ? draft.count : ""} onChange={(event) => update("count", event.target.value)} /></label></div></div></section>}

    {step === 1 && <section className="visit-flow-step" aria-labelledby="reason-step-heading"><p className="visit-flow-kicker">02 / THE REASON</p><h3 id="reason-step-heading">What would you like to discuss?</h3><p>Select the closest topic. This is a conversation guide, not a confirmed service list.</p><div className="visit-choice-grid topic-choices">{topics.map((topic) => <button key={topic} type="button" aria-pressed={draft.topic === topic} onClick={() => update("topic", topic)}><span>{topic}</span><span className="choice-check" aria-hidden="true">✓</span></button>)}</div></section>}

    {step === 2 && <section className="visit-flow-step" aria-labelledby="when-step-heading"><p className="visit-flow-kicker">03 / YOUR PREFERENCE</p><h3 id="when-step-heading">When would suit you?</h3><p>Choose a preferred date and time of day. These are not available appointment slots.</p><div className="calendar-mode" role="group" aria-label="Date calendar"><button type="button" aria-pressed={calendar === "AD"} onClick={() => changeCalendar("AD")}>AD · English</button><button type="button" aria-pressed={calendar === "BS"} onClick={() => changeCalendar("BS")}>BS · Nepali</button></div>{calendar === "AD" ? <><label className="visit-date-label" htmlFor="visit-date">Preferred date (AD)</label><input id="visit-date" type="date" value={draft.date} onChange={(event) => { const value = event.target.value; update("date", value); setBsParts(fromAd(value)?.parts ?? emptyBs); }} /></> : <fieldset className="bs-date-field"><legend>Preferred date (BS)</legend><div className="bs-date-grid"><label>Year<input type="number" inputMode="numeric" min="2000" max="2200" value={bsParts.year} onChange={(event) => changeBsPart("year", event.target.value)} placeholder="2083" /></label><label>Month<input type="number" inputMode="numeric" min="1" max="12" value={bsParts.month} onChange={(event) => changeBsPart("month", event.target.value)} placeholder="1–12" /></label><label>Day<input type="number" inputMode="numeric" min="1" max="32" value={bsParts.day} onChange={(event) => changeBsPart("day", event.target.value)} placeholder="1–32" /></label></div></fieldset>}<p className="date-conversion" aria-live="polite">{draft.date ? (calendar === "AD" ? `BS equivalent: ${fromAd(draft.date)?.label ?? "Unavailable"}` : `AD equivalent: ${draft.date}`) : "Enter a date to see the matching calendar date."}</p><fieldset className="visit-time-field"><legend>Preferred time of day</legend><div className="visit-time-grid">{times.map((time) => <button type="button" aria-pressed={draft.time === time} key={time} onClick={() => update("time", time)}>{time}</button>)}</div></fieldset><label className="visit-notes-label" htmlFor="visit-notes">A short note <span>(optional)</span></label><textarea id="visit-notes" rows={3} maxLength={500} placeholder="What have you noticed?" value={draft.notes} onChange={(event) => update("notes", event.target.value)} /></section>}

    {step === 3 && <section className="visit-flow-step visit-review" aria-labelledby="review-step-heading"><p className="visit-flow-kicker">04 / YOUR PLAN</p><h3 id="review-step-heading">Here is what you chose</h3><p>Review these details before you contact the clinic. No request has been sent.</p><dl><div><dt>Animal</dt><dd>{draft.animal}</dd></div><div><dt>Number of animals</dt><dd>{draft.count || "Not specified"}</dd></div><div><dt>Topic</dt><dd>{draft.topic}</dd></div><div><dt>Date (AD)</dt><dd>{draft.date}</dd></div><div><dt>Date (BS)</dt><dd>{fromAd(draft.date)?.label ?? "Unavailable"}</dd></div><div><dt>Time of day</dt><dd>{draft.time}</dd></div>{draft.notes && <div><dt>Notes</dt><dd>{draft.notes}</dd></div>}</dl><div className="visit-review-edit" aria-label="Edit your plan"><button type="button" onClick={() => setStep(0)}>Change animal</button><button type="button" onClick={() => setStep(1)}>Change reason</button><button type="button" onClick={() => setStep(2)}>Change date and time</button></div><div className="visit-review-notice"><strong>Preview only</strong><p>This plan stays on this screen. The clinic has not received it, and no appointment is booked.</p></div></section>}

    {error && <p className="visit-flow-error" role="alert">{error}</p>}
    <div className="visit-flow-actions">{step > 0 && <button className="visit-back" type="button" onClick={() => { setStep((current) => current - 1); setError(""); }}>Back</button>}{step < 3 ? <button className="visit-next" type="button" disabled={(step === 0 && (!draft.animal || !draft.count)) || (step === 1 && !draft.topic)} onClick={next}>{step === 2 ? "Review my plan" : "Next"}</button> : <button className="visit-next" type="button" onClick={reset}>Start a new plan</button>}</div>
    <p className="visit-flow-footnote">No account needed · Nothing is saved or sent</p>
  </div>;
}
