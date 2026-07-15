"use client";

import { motion } from "framer-motion";
import { staggerChild, staggerParent } from "@/components/ui/AnimatedSection";
import ProductCard from "@/components/product/ProductCard";
import type { Product } from "@/lib/products";

export default function ProductGrid({ products }: { products: Product[] }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={staggerParent}
      className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-14"
    >
      {products.map((product) => (
        <motion.div key={product.slug} variants={staggerChild}>
          <ProductCard product={product} />
        </motion.div>
      ))}
    </motion.div>
  );
}
