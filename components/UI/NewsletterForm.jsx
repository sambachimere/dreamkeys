import React, { useState } from "react";
import axios from "axios";

export function NewsletterForm() {
  const [status, setStatus] = useState({
    submitted: false,
    submitting: false,
    info: { error: false, msg: null },
  });
  const [inputs, setInputs] = useState({
    email: "",
  });

  const handleServerResponse = (ok, msg) => {
    if (ok) {
      setStatus({
        submitted: true,
        submitting: false,
        info: { error: false, msg: msg },
      });
      setInputs({
        email: "",
      });
    } else {
      setStatus({
        info: { error: true, msg: msg },
      });
    }
  };
  const handleOnChange = (e) => {
    e.persist();
    setInputs((prev) => ({
      ...prev,
      [e.target.id]: e.target.value,
    }));
    setStatus({
      submitted: false,
      submitting: false,
      info: { error: false, msg: null },
    });
  };
  const handleOnSubmit = (e) => {
    e.preventDefault();
    setStatus((prevStatus) => ({ ...prevStatus, submitting: true }));
    axios({
      method: "POST",
      url: "https://formspree.io/f/mgebnqla",
      data: inputs,
    })
      .then((response) => {
        handleServerResponse(true, "Merci, votre email a été envoyé.");
      })
      .catch((error) => {
        handleServerResponse(false, error.response.data.error);
      });
  };

  return (
    <main className="w-full">
      <form onSubmit={handleOnSubmit} className="flex flex-col sm:flex-row text-lg sm:text-2xl text-[#D96051] mx-5">
        <input
          id="email"
          type="email"
          placeholder="Email"
          name="_replyto"
          onChange={handleOnChange}
          required
          value={inputs.email}
          className="text-lg sm:text-2xl w-full border border-[#D96051] bg-white px-4 py-2 text-center xl:text-start text-[#D96051] focus:text-[#D96051] focus:outline-none focus:ring-2 focus:ring-[#D96051] focus:border-transparent"
        />

        <button
          type="submit"
          disabled={status.submitting}
          className="w-full sm:w-fit cursor-pointer border border-[#D96051] bg-[#D96051] px-4 py-2 text-white hover:text-white hover:bg-[#D96051] focus:outline-none focus:ring-2 focus:ring-[#D96051] focus:border-transparent"
        >
          {!status.submitting ? (!status.submitted ? "Envoyer" : "Envoyé") : "En cours d'envoi..."}
        </button>
      </form>
      {status.info.error && <div className="error">Error: {status.info.msg}</div>}
      {!status.info.error && status.info.msg && <p>{status.info.msg}</p>}
    </main>
  );
}
