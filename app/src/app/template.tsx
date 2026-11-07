"use client";
import { motion } from "framer-motion";
// template.tsx remounts on EVERY navigation — gives page-enter animation on every link
export default function Template({children}:{children:React.ReactNode}){
  return <motion.div initial={{opacity:0, y:18}} animate={{opacity:1, y:0}} transition={{duration:.45, ease:[.22,1,.36,1]}}>{children}</motion.div>;
}
