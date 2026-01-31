interface FeatureCardProps {
  title: string;
  description: string;
}

export function FeatureCard({ title, description }: FeatureCardProps) {
  return (
    <div className='flex flex-col items-center justify-center p-8 bg-white dark:bg-[#141414] rounded-2xl shadow-lg border border-gray-200 dark:border-neutral-800 transition-transform hover:scale-105'>
      <h3 className='text-2xl font-semibold mb-4 text-gray-900 dark:text-white'>
        {title}
      </h3>
      <p className='text-gray-600 dark:text-neutral-400 text-center leading-relaxed'>
        {description}
      </p>
    </div>
  );
}
