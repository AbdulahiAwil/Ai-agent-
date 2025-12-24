import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";


type Runking = {
    store: string;
    lowestPrice: number;
    currency?: string;
    
    confidence: number;
    reasoning: string;
    url: string;
    imageUrl: string;
    name: string;
    price: number;
    snippet?: string;
    
   
  };
  
  type RunkingCardProps = {
    ranking: Runking[];
  };


const RunkingPriceCard = ({ranking}: RunkingCardProps) => {
  return (
   

    <Card>
      <CardHeader className="text-center ">
        <CardTitle>Runking Price ({ranking.length})</CardTitle>
      </CardHeader>
      <CardContent>
        {/* <div className="space-y-3 max-h-96 overflow-auto">
          {ranking.map((runk, i) => (
            <div key={i} className="border p-3 rounded flex gap-3">
              {runk.imageUrl && (
                <img 
                  src={runk.imageUrl} 
                  alt={runk.name}
                  className="w-20 h-20 object-cover rounded flex-shrink-0"
                />
              )}
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-sm">{runk.name}</h4>
                <p className="text-xs text-gray-600 mt-1 line-clamp-2">{runk.currency}</p>
                {runk.lowestPrice && (
                  <span className="text-xs text-gray-500 mt-1 inline-block">{runk.lowestPrice}</span>
                )}
                <a 
                  href={runk.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-xs text-blue-600 hover:underline mt-1 inline-block"
                >
                  Read more →
                </a>
              </div>
            </div>
          ))}
        </div> */}

         <div className="grid md:grid-cols-3 gap-2.5 space-y-3 max-h-96 overflow-auto">
          {ranking.map((rank, i) => (
            <div key={i} className="border p-3 rounded flex gap-3">
              {rank.imageUrl && (
                <img 
                  src={rank.imageUrl} 
                  alt={rank.name}
                  className="w-20 h-20 object-cover rounded flex-shrink-0"
                />
              )}
             <div className="flex-1 min-w-0">
  <h4 className="font-medium text-sm text-gray-900">
    {rank.name}
  </h4>

  <p className="text-xs text-gray-600 mt-1 line-clamp-2">
    {rank.snippet}
  </p>

  {/* Price Section */}
  <div className="mt-2 flex items-center gap-2">
    <span className="text-xs font-semibold text-green-700 bg-green-50 px-2 py-0.5 rounded-full">
    {rank.lowestPrice}
    </span>

    {rank.currency && rank.currency !== "Not Found" && (
      <span className="text-[10px] text-gray-500 uppercase tracking-wide">
        {rank.currency}
      </span>
    )}
  </div>

  {/* Source */}
  {rank.store && (
    <span className="text-xs text-gray-500 mt-1 inline-block">
      {rank.store}
    </span>
  )}

  {/* Link */}
  <a
    href={rank.url}
    target="_blank"
    rel="noopener noreferrer"
    className="text-xs border bg-gray-700 rounded-lg p-1 text-white hover:underline mt-1 inline-block"
  >
    Read more
  </a>
</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>


  )
}

export default RunkingPriceCard