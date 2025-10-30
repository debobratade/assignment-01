"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Meet3dimli() {
  return (
    <section className="relative w-full overflow-hidden">
      <div className="container mx-auto grid w-full max-w-screen-2xl grid-cols-1 items-center gap-12 px-6 py-16 md:grid-cols-2 md:gap-4 md:py-24">
        <div className="flex flex-col items-center gap-6 text-center md:items-start md:text-left">
          <motion.h2
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="text-[15px] sm:text-2xl font-medium text-white"
          >
            Meet 3DIMLI
          </motion.h2>

          <motion.h2
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-5xl lg:text-5xl xl:text-5xl font-medium text-white"
          >
            <span className="mr-2 inline-block">Your</span>
            <span className="mr-2 inline-block">All-in-one</span>
            <span className="mr-2 inline-block">Digital</span>
            <span className="mr-2 inline-block">Commerce</span>
            <span className="mr-2 inline-block">Platform</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-[11.25px] sm:text-lg text-neutral-300 leading-relaxed max-w-xl"
          >
            <span className="font-semibold text-white">
              Sell 3D Models, E-books, and digital products
            </span>{" "}
            effortlessly. Manage your store, deliver products seamlessly, and
            reach a global audience.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Link
              href="https://www.3dimli.com/sign-in"
              className="nc-Button btn-shine flex w-[150px] sm:w-[15rem] items-center justify-center rounded-full border border-neutral-700 bg-transparent px-[0.9375rem] py-[0.53rem] text-[8.7px] sm:px-6 sm:py-3 sm:text-base font-medium text-neutral-50 hover:bg-neutral-800 transition-all duration-200 ease-in-out"
            >
              Start Selling Now
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="ml-2 h-[10px] w-[10px] sm:h-4 sm:w-4"
              >
                <path d="m9 18 6-6-6-6"></path>
              </svg>
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <video
            width="100%"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster="https://media.cgvizstudio.com/cg-viz-media/images/3DIMLI%20Images/Meet-3DIMLI/3DIMLI-Creators.avif"
            className="rounded-l-full w-full max-w-xl"
          >
            <source
              src="https://media.cgvizstudio.com/cg-viz-media/images/3DIMLI%20Images/Meet-3DIMLI/3DIMLI-Creators.webm"
              type="video/webm"
            />
          </video>
        </motion.div>
      </div>

      <div className="w-full mx-auto md:-mt-6 flex flex-col items-center perspective">
        <div className="w-full mx-auto overflow-hidden">
          <div className="flex flex-row w-full">
            <div className="flex-1 flex flex-col items-center text-center p-1 sm:p-9 relative overflow-hidden">
              <div className="absolute inset-0 left-0 bg-gradient-to-r from-transparent via-blue-100/30 to-transparent dark:via-blue-900/10 -translate-x-full animate-shimmer"></div>
              <h3 className="text-[18.75px] sm:text-[30px] md:text-5xl font-medium text-white">
                Global
              </h3>
              <p className="text-[#FF6B35] text-[10px] sm:text-base">
                For creators worldwide.
              </p>
            </div>

            <div className="flex items-center">
              <div className="w-px bg-neutral-200 dark:bg-neutral-700 h-[60%] my-auto"></div>
            </div>

            <div className="flex-1 flex flex-col items-center text-center p-1 sm:p-9 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-orange-100/30 to-transparent dark:via-orange-900/10 -translate-x-full animate-shimmer"></div>
              <h3 className="text-[18.75px] sm:text-[30px] md:text-5xl font-medium text-white">
                Earnings
              </h3>
              <p className="text-[#FF6B35] text-[10px] sm:text-base">
                Keep 100% of what you earn.
              </p>
            </div>

            <div className="flex items-center">
              <div className="w-px bg-neutral-200 dark:bg-neutral-700 h-[60%] my-auto"></div>
            </div>

            <div className="flex-1 flex flex-col items-center text-center p-1 sm:p-9 relative overflow-hidden">
              <div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-green-100/30 to-transparent dark:via-green-900/10 -translate-x-full animate-shimmer"
                style={{ animationDelay: "2.2s" }}
              ></div>
              <h3 className="text-[18.75px] sm:text-[30px] md:text-5xl font-medium text-white">
                Support
              </h3>
              <p className="text-[#FF6B35] text-[10px] sm:text-base">
                We've got your back.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
