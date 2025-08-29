import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useState, useEffect } from "react";

interface ScrollImageListProps {
  images: string[];
  className?: string;
}

const ScrollImageList = ({ images, className = "" }: ScrollImageListProps) => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className={`space-y-8 ${className}`}>
      {images.map((image, index) => (
        <ScrollImageItem
          key={index}
          image={image}
          index={index}
          isActive={activeIndex === index}
          onInView={() => setActiveIndex(index)}
        />
      ))}
    </div>
  );
};

interface ScrollImageItemProps {
  image: string;
  index: number;
  isActive: boolean;
  onInView: () => void;
}

const ScrollImageItem = ({ image, index, isActive, onInView }: ScrollImageItemProps) => {
  const { ref, inView } = useInView({
    threshold: 0.6,
    triggerOnce: false,
  });

  useEffect(() => {
    if (inView) {
      onInView();
    }
  }, [inView, onInView]);

  return (
    <motion.div
      ref={ref}
      className="flex justify-center"
      initial={{ scale: index === 0 ? 1.2 : 0.8, opacity: 0 }}
      animate={{
        scale: isActive ? 1.2 : 0.8,
        opacity: 1,
      }}
      transition={{
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
    >
      <div className="w-80 h-60 rounded-xl overflow-hidden shadow-2xl">
        <motion.img
          src={image}
          alt={`Scroll image ${index + 1}`}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </motion.div>
  );
};

export default ScrollImageList;