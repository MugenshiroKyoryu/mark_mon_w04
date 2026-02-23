import React from "react";

export interface Place {
  id: number;
  name: string;
  description: string;
  imageUrl: string;
  placeId: string;
}

type PlaceCardProps = {
  place: Place;
};

const PlaceCard: React.FC<PlaceCardProps> = ({ place }) => {
  return (
    <div className="border border-base-300 rounded-xl p-4 mb-4 flex gap-4">
      <img
        src={place.imageUrl}
        alt={place.name}
        className="w-[200px] h-[140px] object-cover rounded-lg"
      />

      <div className="flex-1">
        <h2 className="text-xl font-semibold mb-2">{place.name}</h2>

        {/* Collapse DaisyUI */}
        <div className="collapse bg-base-100 border border-base-300 rounded-lg">
          <input type="checkbox" />
          <div className="collapse-title text-sm font-semibold">
            รายละเอียด
          </div>
          <div className="collapse-content text-sm">
            <p>{place.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaceCard;
