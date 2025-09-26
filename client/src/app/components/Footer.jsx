"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
      className="bg-gray-900 text-gray-300 py-10 mt-12"
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-10">
        {/* About */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">
            KingsWardrobe
          </h3>
          <p className="text-sm leading-relaxed">
            Premium sneakers and football jerseys with unbeatable style. Step
            into your crown, dress like royalty.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/products" className="hover:text-white">
                Shoes
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-white">
                Jerseys
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/login" className="hover:text-white">
                Login
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact & Socials */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">
            Stay Connected
          </h3>
          <p className="text-sm">Email: support@kingswardrobe.com</p>
          <p className="text-sm">Phone: +234 800 123 4567</p>
          <div className="flex space-x-4 mt-4">
            <Link href="https://facebook.com" target="_blank">
              <FaFacebookF className="text-xl hover:text-white transition" />
            </Link>
            <Link href="https://instagram.com" target="_blank">
              <FaInstagram className="text-xl hover:text-white transition" />
            </Link>
            <Link href="https://twitter.com" target="_blank">
              <FaTwitter className="text-xl hover:text-white transition" />
            </Link>
            <Link href="https://linkedin.com" target="_blank">
              <FaLinkedinIn className="text-xl hover:text-white transition" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom note */}
      <div className="mt-10 text-center text-sm text-gray-500 border-t border-gray-700 pt-4">
        © {new Date().getFullYear()} KingsWardrobe. All rights reserved.
      </div>
    </motion.footer>
  );
}
