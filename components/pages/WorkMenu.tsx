"use client";

/* WORK PAGE, PHONES: the category menu of the home page in place of the tabs.
   It is loaded only on a phone, so larger screens don't download it for nothing.
   Until it is there, .works__menu (styles/pages.css) shows an empty pill in its place. */
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const CategorySelect = dynamic(() => import("@/components/sections/CategorySelect"), { ssr: false });

export default function WorkMenu() {
  const [phone, setPhone] = useState(false);

  useEffect(() => {
    const small = window.matchMedia("(max-width: 600px)"); // same width as in styles/pages.css
    const check = () => setPhone(small.matches);
    check();
    small.addEventListener("change", check);
    return () => small.removeEventListener("change", check);
  }, []);

  return <div className="works__menu">{phone ? <CategorySelect /> : null}</div>;
}
