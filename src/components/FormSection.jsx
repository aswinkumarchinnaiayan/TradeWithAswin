import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function FormSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    occupation: "",
    gender: "Male",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    setErrorMsg(""); // Clear error when typing
    setForm({ ...form, [e.target.id]: e.target.value });
  };

  const validate = () => {
    if (!form.name.trim()) return "Name is required";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return "Enter a valid email address";
    if (form.phone.length < 10) return "Phone number must be at least 10 digits";
    if (!form.occupation.trim()) return "Occupation is required";
    return null;
  };

  const submitForm = async () => {
    const error = validate();
    if (error) {
      setErrorMsg(error);
      return;
    }

    setLoading(true);

    try {
      // Opting for optimistic UI: If it hits the try block, we show success 
      // but only after a brief artificial delay for realism
      await fetch(
        "https://script.google.com/macros/s/AKfycbwVQImYoQwy4lLZrRDR1vU9OTTBGTVtE6ixfqIpjithRCM1H6PaRU3OwKXRMi22tpbocQ/exec",
        {
          method: "POST",
          body: JSON.stringify(form),
          mode: 'no-cors', // Common for Google Apps Script
          headers: { "Content-Type": "text/plain;charset=utf-8" },
        }
      );
      setSuccess(true);
    } catch (err) {
      setErrorMsg("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyles = "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all mb-4";

  return (
    <section id="form-section" className="min-h-screen flex justify-center items-center bg-[#050505] relative overflow-hidden px-4">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-600/10 blur-[120px] rounded-full -z-10" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="w-full max-w-[450px] p-8 md:p-10 rounded-3xl bg-white/[0.03] backdrop-blur-2xl border border-white/10 shadow-2xl"
      >
        <AnimatePresence mode="wait">
          {!success ? (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-white">Trade With Aswin</h2>
                <p className="text-gray-400 mt-2">Secure your spot in our next plan.</p>
              </div>

              <div className="space-y-1">
                <input id="name" onChange={handleChange} placeholder="Full Name" className={inputStyles} />
                <input id="email" onChange={handleChange} type="email" placeholder="Email Address" className={inputStyles} />
                <input id="phone" onChange={handleChange} type="tel" placeholder="Phone Number" className={inputStyles} />
                <input id="occupation" onChange={handleChange} placeholder="Occupation" className={inputStyles} />
                
                <div className="relative">
                  <select id="gender" onChange={handleChange} className={`${inputStyles} appearance-none cursor-pointer`}>
                    <option className="bg-black">Male</option>
                    <option className="bg-black">Female</option>
                    <option className="bg-black">Other</option>
                  </select>
                  <div className="absolute right-4 top-4 pointer-events-none text-gray-500">▼</div>
                </div>
              </div>

              {errorMsg && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-400 text-sm mb-4 ml-1">
                  ⚠ {errorMsg}
                </motion.p>
              )}

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={submitForm}
                disabled={loading}
                className="w-full mt-2 py-4 bg-gradient-to-r from-blue-600 to-indigo-500 text-white font-bold rounded-xl shadow-lg shadow-blue-600/20 transition-all disabled:opacity-50 flex justify-center items-center gap-2"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : "Request Instant Access"}
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-10"
            >
              <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-white mb-4">You're on the list!</h2>
              <p className="text-gray-400 leading-relaxed">
                You're in! 🎉 Our team will contact you soon via call and email.
              </p>
              <motion.button
                onClick={() => setSuccess(false)}
                className="mt-8 text-sm text-gray-500 hover:text-white transition-colors"
              >
                Submit another response
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}