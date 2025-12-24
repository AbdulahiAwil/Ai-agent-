import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";


type Store = {
    name: string;
    url: string;
    snippet: string;
    source?: string;
    imageUrl?: string;
    priceHint?: string;
    currency?: string;
   
  };
  
  type StoreCardProps = {
    stores: Store[];
  };


const StoreCard = ({stores}: StoreCardProps) => {
  return (
   

    <Card>
      <CardHeader className="text-center ">
        <CardTitle>Stores ({stores.length})</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-3 gap-2.5 space-y-3 max-h-96 overflow-auto">
          {stores.map((store, i) => (
            <div key={i} className="border p-3 rounded flex gap-3">
              {store.imageUrl && (
                <img 
                  src={store.imageUrl} 
                  alt={store.name}
                  className="w-20 h-20 object-cover rounded flex-shrink-0"
                />
              )}
             <div className="flex-1 min-w-0">
  <h4 className="font-medium text-sm text-gray-900">
    {store.name}
  </h4>

  <p className="text-xs text-gray-600 mt-1 line-clamp-2">
    {store.snippet}
  </p>

  {/* Price Section */}
  <div className="mt-2 flex items-center gap-2">
    <span className="text-xs font-semibold text-green-700 bg-green-50 px-2 py-0.5 rounded-full">
      {store.priceHint !== "Not Found"
        ? `${store.priceHint}`
        : "Price not available"}
    </span>

    {store.currency && store.currency !== "Not Found" && (
      <span className="text-[10px] text-gray-500 uppercase tracking-wide">
        {store.currency}
      </span>
    )}
  </div>

  {/* Source */}
  {store.source && (
    <span className="text-xs text-gray-500 mt-1 inline-block">
      {store.source}
    </span>
  )}

  {/* Link */}
  <a
    href={store.url}
    target="_blank"
    rel="noopener noreferrer"
    className="text-xs border bg-gray-700 rounded-lg p-1 text-white hover:underline mt-1 inline-block"
  >
    Read more →
  </a>
</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>


  )
}

export default StoreCard