import React, { useState } from 'react';
import { GenericApp } from './Generic';

export default function Maps() {
  const [routing, setRouting] = useState(false);
  return (
    <GenericApp
      icon="map"
      title={routing ? 'Routing...' : 'Maps'}
      description={
        routing ? 'Calculating the fastest route to your destination' : 'Search for a place or get directions'
      }
      actionLabel={routing ? 'Cancel' : 'Get Directions'}
      onAction={() => setRouting((r) => !r)}
    />
  );
}
