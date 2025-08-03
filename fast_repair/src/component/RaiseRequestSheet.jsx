import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LogoLoader from "./Loder";

const categories = ["AC", "Washing Machine", "RO", "Fridge", "Microwave"];

export default function RaiseRequestSheet() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [category, setCategory] = useState("");
  const [issue, setIssue] = useState("");
  const [location, setLocation] = useState("");
  const [time, setTime] = useState("");

  const [showWaitingPopup, setShowWaitingPopup] = useState(false);

  const toggleSheet = () => {
    setOpen(!open);
    setStep(1);
  };

  const next = () => setStep((s) => Math.min(4, s + 1));
  const prev = () => setStep((s) => Math.max(1, s - 1));

  const handleSubmit = () => {
    const requestData = { category, issue, location, time };
    console.log("Submitting Request:", requestData);
    toggleSheet();
    setShowWaitingPopup(true);

    setTimeout(() => {
      setShowWaitingPopup(false);
    }, 60000); // hide after 60 seconds
  };

  return (
    <>
      <button
        onClick={toggleSheet}
        className="fixed bottom-6 left-1/2 -translate-x-1/2 px-6 py-3 text-lg rounded-2xl shadow-xl bg-purple-600 hover:bg-purple-700 text-white z-50"
      >
        Raise a Request
      </button>

      <AnimatePresence>
        {open && (
          <>
            {/* Overlay */}
            <motion.div
              className="fixed inset-0 bg-black/30 z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={toggleSheet}
            />

            {/* Bottom Sheet */}
            <motion.div
              className="fixed bottom-0 left-0 right-0 bg-white p-4 rounded-t-2xl z-50"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <h2 className="text-xl font-bold text-center mb-4">Help Request</h2>

              {step === 1 && (
                <div>
                  <p className="mb-2 font-medium">Select Service Category</p>
                  <div className="grid grid-cols-2 gap-2">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        className={`px-4 py-2 rounded border ${
                          category === cat ? "bg-purple-600 text-white" : "bg-white text-black"
                        }`}
                        onClick={() => setCategory(cat)}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div>
                  <p className="mb-2 font-medium">Describe Your Issue</p>
                  <textarea
                    className="w-full p-2 border rounded"
                    placeholder="e.g. AC not cooling properly"
                    value={issue}
                    onChange={(e) => setIssue(e.target.value)}
                  />
                </div>
              )}

              {step === 3 && (
                <div>
                  <p className="mb-2 font-medium">Your Location</p>
                  <input
                    className="w-full p-2 border rounded"
                    placeholder="Enter your location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>
              )}

              {step === 4 && (
                <div>
                  <p className="mb-2 font-medium">Preferred Time</p>
                  <input
                    type="datetime-local"
                    className="w-full p-2 border rounded"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                  />
                </div>
              )}

              <div className="flex justify-between pt-4">
                {step > 1 ? (
                  <button
                    onClick={prev}
                    className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
                  >
                    Back
                  </button>
                ) : (
                  <div />
                )}

                {step < 4 ? (
                  <button
                    onClick={next}
                    className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700"
                    disabled={step === 1 && !category}
                  >
                    Next
                  </button>
                ) : (
                  <button
                    onClick={handleSubmit}
                    className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                  >
                    Submit
                  </button>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

   {/* Waiting Popup */}
<AnimatePresence>
  {showWaitingPopup && (
    <motion.div
      className="fixed bottom-0 left-0 right-0 bg-white shadow-xl border-t rounded-t-2xl z-50 p-4 flex flex-col items-center"
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "100%" }}
      transition={{ type: "spring", stiffness: 200, damping: 25 }}
    >
         {/* Logo Loader Adjusted */}
      <div className="w-24 h-20 overflow-hidden flex items-center justify-center mb-3">
  <LogoLoader />
</div>
      {/* Spinner & Text */}
      <div className="flex items-center space-x-3 mb-3">
        {/* <div className="w-6 h-6 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div> */}
        <p className="text-lg font-semibold text-gray-800">
          Waiting for technician to accept...
        </p>
      </div>

     


      {/* Progress Bar */}
      <div className="w-full mt-2 bg-gray-200 rounded-full h-2 overflow-hidden">
        <motion.div
          className="h-2 bg-purple-600 rounded-full"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 60, ease: "linear" }}
        />
      </div>
    </motion.div>
  )}
</AnimatePresence>

    </>
  );
}
