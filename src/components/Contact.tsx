import { useState, type ChangeEvent, type FormEvent } from "react";
import { profile } from "../data";

type FormState = {
  name: string;
  email: string;
  project: string;
  budget: string;
  details: string;
};

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    project: "",
    budget: "",
    details: "",
  });

  const set =
    (key: keyof FormState) =>
    (
      e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) =>
      setForm({ ...form, [key]: e.target.value });

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project inquiry: ${form.project}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nBudget: ${form.budget}\n\n${form.details}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="contact">
      <div className="contact-left">
        <h2>
          LET'S CREATE
          <br />
          SOMETHING
        </h2>
        <p>HAVE A PROJECT IN MIND? TELL ME ABOUT IT AND I'LL GET BACK TO YOU.</p>
        <div className="contact-info">
          <span>{profile.phone}</span>
          <span>{profile.email}</span>
        </div>
      </div>

      <form onSubmit={submit}>
        <div className="row">
          <label>
            FULL NAME *
            <input
              required
              value={form.name}
              onChange={set("name")}
              placeholder="Your name"
            />
          </label>
          <label>
            EMAIL ADDRESS *
            <input
              required
              type="email"
              value={form.email}
              onChange={set("email")}
              placeholder="you@email.com"
            />
          </label>
        </div>
        <div className="row">
          <label>
            PROJECT NAME *
            <input
              required
              value={form.project}
              onChange={set("project")}
              placeholder="Website, API, system..."
            />
          </label>
          <label>
            BUDGET RANGE *
            <select required value={form.budget} onChange={set("budget")}>
              <option value="">Select budget</option>
              <option>Under $200</option>
              <option>$200 - $500</option>
              <option>$500 - $1,000</option>
              <option>$1,000+</option>
            </select>
          </label>
        </div>
        <label>
          PROJECT DETAILS *
          <textarea
            required
            rows={5}
            value={form.details}
            onChange={set("details")}
            placeholder="Type here..."
          />
        </label>
        <button className="pill" type="submit">
          SUBMIT NOW
        </button>
      </form>
    </section>
  );
}