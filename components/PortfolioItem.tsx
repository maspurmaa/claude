import Image from "next/image";

interface PortfolioItemProps {
  title: string;
  category: string;
  imageUrl: string;
}

export default function PortfolioItem({ title, category, imageUrl }: PortfolioItemProps) {
  return (
    <div className="relative group overflow-hidden rounded-lg shadow-lg cursor-pointer">
      <div className="relative h-64 w-full">
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-110"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
          <h3 className="text-xl font-bold mb-1">{title}</h3>
          <p className="text-sm text-gray-200">{category}</p>
        </div>
      </div>
    </div>
  );
}
