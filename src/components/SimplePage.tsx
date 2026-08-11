export default function SimplePage({ title, content }: { title: string, content: string }) {
  return (
    <div className="bg-white min-h-screen py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-black text-blue-900 mb-8">{title}</h1>
        <div className="prose prose-blue max-w-none text-gray-600 leading-relaxed space-y-6 text-lg">
          <p>{content}</p>
          <p>Samwest Wholesale Goods is committed to providing the highest quality household commodities at prices that make sense for both individual families and growing businesses. Our mission is to bridge the gap between manufacturers and consumers through efficient logistics and fair pricing models.</p>
          <h2 className="text-2xl font-bold text-gray-900 pt-8">Our Core Values</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Integrity:</strong> Transparent pricing with no hidden costs.</li>
            <li><strong>Efficiency:</strong> Fast delivery to keep your home or business running.</li>
            <li><strong>Quality:</strong> Only sourcing the most trusted brands in the market.</li>
            <li><strong>Customer Success:</strong> Your growth is our growth.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
